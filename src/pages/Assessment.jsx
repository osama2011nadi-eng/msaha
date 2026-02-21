
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { assessmentV1 } from '../data/assessment_v1';
import { useAuth } from '../hooks/useAuth';
import { db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { analyzeAssessment } from '../lib/analysis';
import { ArrowRight } from 'lucide-react';

const Assessment = () => {
    const navigate = useNavigate();
    const { user, completeIntake } = useAuth();

    // State to track progress
    // We flatten the sections logic slightly for easier navigation? 
    // Or we keep track of { sectionIndex, questionIndex }
    const [sectionIndex, setSectionIndex] = useState(0);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const currentSection = assessmentV1.sections[sectionIndex];
    const currentQuestion = currentSection?.items[questionIndex];

    const isLastSection = sectionIndex === assessmentV1.sections.length - 1;
    const isLastQuestionInSection = questionIndex === currentSection?.items.length - 1;

    // --- Helper to get choices ---
    const getAnswerSet = (setId) => {
        return assessmentV1.answer_sets[setId] || [];
    };

    // --- Actions ---
    const handleSelect = (value) => {
        if (!currentQuestion) return;
        setAnswers(prev => ({
            ...prev,
            [currentQuestion.key]: value
        }));
    };

    const handleBack = () => {
        if (questionIndex > 0) {
            setQuestionIndex(prev => prev - 1);
        } else if (sectionIndex > 0) {
            const prevSectionIndex = sectionIndex - 1;
            const prevSection = assessmentV1.sections[prevSectionIndex];
            setSectionIndex(prevSectionIndex);
            setQuestionIndex(prevSection.items.length - 1);
        }
    };

    const handleNext = async () => {
        // Validation handled by disabling button if no answer
        const currentAnswer = answers[currentQuestion.key];

        // --- Special Logic: Safety Gate Check ---
        // If question is PHQ-9 Q9 (Safety Trigger)
        if (currentQuestion.flags?.safety_trigger && currentAnswer >= 1) { // 1 means 'Several days' or more
            // Trigger Safety Gate Section Immediate Injection?
            // User requirement: "If phq9.q9 >= 1 -> Ask Safety Gate Immediately"
            // Our current structure has SAFETY_GATE as the *next* section (index 1) after PHQ-9 (index 0).
            // So natural flow works IF Safety Gate is next.
            // But if user answer is 0, we might want to SKIP Safety Gate?
            // Let's implement SKIP logic.
        }

        // --- Navigation Logic ---
        if (isLastQuestionInSection) {
            // Check Section Transitions / Skips
            let nextSecIndex = sectionIndex + 1;

            // Logic: Skip Safety Gate if NOT needed?
            // Rule: Act1: when phq9.q9 >= 1 then ASK_SAFETY_GATE
            // Implies if phq9.q9 == 0, we might SKIP it?
            if (currentSection.id === 'PHQ9_AR') {
                const q9Val = answers['phq9.q9'] || 0;
                if (q9Val === 0) {
                    // Start skipping sections until we find one that is NOT Safety Gate?
                    // Or just hardcode skip if ID is SAFETY_GATE
                    if (assessmentV1.sections[nextSecIndex]?.id === 'SAFETY_GATE') {
                        nextSecIndex++; // Skip Safety Gate
                    }
                }
            }

            if (nextSecIndex >= assessmentV1.sections.length) {
                await handleSubmit();
            } else {
                setSectionIndex(nextSecIndex);
                setQuestionIndex(0);
            }
        } else {
            setQuestionIndex(prev => prev + 1);
        }
    };

    const handleSubmit = async () => {
        console.log('=== SUBMIT STARTED ===');
        setIsSubmitting(true);
        try {
            console.log('Analyzing assessment with answers:', answers);
            const analysisResult = await analyzeAssessment(answers);
            console.log('Analysis result:', analysisResult);

            // Prepare Data payload
            const userData = {
                intake_done: true,
                intake_answers: answers,
                analysis: analysisResult,
                updatedAt: serverTimestamp(),
                progress: {
                    day: 1,
                    xp: 0,
                    completedTasks: [],
                    lastAccess: serverTimestamp()
                }
            };

            if (user) {
                console.log('Saving to Firestore...');
                await setDoc(doc(db, "users", user.uid), userData, { merge: true });
                console.log('Firestore save complete');
                completeIntake();
            } else {
                console.warn('No user found, skipping Firestore save');
            }

            // Redirect logic (Safe vs Emergency)
            if (analysisResult.emergency) {
                // Navigate to a special emergency route or show modal? 
                // For now, Plan page handles it via 'S6' state check
            }

            console.log('Navigating to /plan...');
            navigate('/plan');

        } catch (error) {
            console.error("=== SUBMISSION ERROR ===", error);
            alert('حدث خطأ أثناء التحليل. سيتم المتابعة بدون حفظ.');
            // Navigate anyway to avoid getting stuck
            navigate('/plan');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!currentQuestion) return <div>Loading...</div>;

    const currentAnswer = answers[currentQuestion.key];
    const choices = getAnswerSet(currentQuestion.answer_set);

    const canGoBack = sectionIndex > 0 || questionIndex > 0;

    return (
        <Layout>
            <div style={{ padding: '1rem 0', maxWidth: '600px', margin: '0 auto' }}>
                {/* Beta Label */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '1rem',
                    fontSize: '0.85rem',
                    color: 'var(--color-text-secondary)',
                    opacity: 0.7
                }}>
                    نسخة تجريبية
                </div>

                {/* Progress Indicator */}
                <div style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}>
                    {assessmentV1.sections.map((sec, idx) => (
                        <div key={idx} style={{
                            flex: 1,
                            height: '4px',
                            backgroundColor: idx <= sectionIndex ? 'var(--color-accent)' : 'var(--color-bg-card)',
                            borderRadius: '2px'
                        }} />
                    ))}
                </div>

                <Card>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <span style={{
                            fontSize: '0.8rem',
                            color: 'var(--color-accent)',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            {currentSection.title}
                        </span>
                        {currentSection.timeframe && (
                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>
                                {currentSection.timeframe}
                            </p>
                        )}
                    </div>

                    <h2 style={{ fontSize: '1.3rem', marginBottom: '2rem', lineHeight: '1.5' }}>
                        {currentQuestion.text}
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                        {currentQuestion.type === 'TEXTAREA' ? (
                            <textarea
                                value={currentAnswer || ''}
                                onChange={(e) => handleSelect(e.target.value)}
                                placeholder="اكتب هنا..."
                                style={{
                                    width: '100%',
                                    minHeight: '150px',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    border: '2px solid var(--color-border)',
                                    backgroundColor: 'var(--color-bg-secondary)',
                                    color: 'var(--color-text-primary)',
                                    fontSize: '1rem',
                                    lineHeight: '1.6',
                                    resize: 'vertical',
                                    fontFamily: 'inherit',
                                    direction: 'rtl'
                                }}
                            />
                        ) : (
                            choices.map((choice, idx) => {
                                const isSelected = currentAnswer === choice.value;
                                return (
                                    <Button
                                        key={idx}
                                        variant={isSelected ? 'primary' : 'outline'}
                                        onClick={() => handleSelect(choice.value)}
                                        style={{
                                            justifyContent: 'flex-start',
                                            padding: '1rem',
                                            textAlign: 'right'
                                        }}
                                    >
                                        {choice.label}
                                    </Button>
                                );
                            })
                        )}
                    </div>
                </Card>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {canGoBack ? (
                        <Button
                            variant="outline"
                            onClick={handleBack}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            <ArrowRight size={18} />
                            رجوع
                        </Button>
                    ) : (
                        <div></div>
                    )}
                    <Button
                        onClick={handleNext}
                        disabled={(currentQuestion.type !== 'TEXTAREA' && currentAnswer === undefined) || isSubmitting}
                        style={{ minWidth: '120px' }}
                    >
                        {isSubmitting ? 'جاري الإرسال...' : (isLastSection && isLastQuestionInSection) ? 'إنهاء' : 'التالي'}
                    </Button>
                </div>

                {/* Auto advance helper for Select */}
                {(currentQuestion.type === 'select' || currentQuestion.type === 'choice') && (
                    <div style={{ marginTop: '2rem' }}>
                        {/* Optional: we can hide this if we want strict click flow */}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Assessment;
