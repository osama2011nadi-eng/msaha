import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProgressArrow from '../components/ui/ProgressArrow';
import { useAuth } from '../hooks/useAuth';
import { db } from '../lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { CheckCircle, Lock, Star } from 'lucide-react';
import useSound from '../hooks/useSound';

const Plan = () => {
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const [userData, setUserData] = useState(null);
    const [loadingData, setLoadingData] = useState(true);

    const [currentTask, setCurrentTask] = useState(null);
    const [isTaskCompleted, setIsTaskCompleted] = useState(false);

    useEffect(() => {
        if (isLoading) return;
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const docRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    if (!data.intake_done || !data.analysis) {
                        navigate('/assessment');
                        return;
                    }
                    setUserData(data);
                } else {
                    // No doc found?
                    navigate('/assessment');
                }
            } catch (err) {
                console.error("Error loading plan", err);
            } finally {
                setLoadingData(false);
            }
        };

        fetchData();
    }, [user, isLoading, navigate]);

    useEffect(() => {
        if (userData && userData.analysis && userData.progress) {
            // Find today's task
            const day = userData.progress.day;
            const dayTask = userData.analysis.plan?.daily_tasks?.find(t => t.day === day);

            setCurrentTask(dayTask);
            setIsTaskCompleted(userData.progress.completedTasks.includes(day));
        }
    }, [userData]);

    const { playSound } = useSound();

    const handleCompleteTask = async () => {
        if (!userData || isTaskCompleted) return;

        playSound('success');

        const currentProgress = userData.progress;
        const newXp = (currentProgress.xp || 0) + (currentTask?.xp || 10);
        const newCompleted = [...(currentProgress.completedTasks || []), currentProgress.day];

        const updatedProgress = {
            ...currentProgress,
            xp: newXp,
            completedTasks: newCompleted
        };

        // Optimistic Update
        setUserData(prev => ({ ...prev, progress: updatedProgress }));
        setIsTaskCompleted(true);

        try {
            await updateDoc(doc(db, "users", user.uid), {
                progress: updatedProgress
            });
        } catch (err) {
            console.error("Failed to save progress", err);
        }
    };

    const advanceDayDebug = async () => {
        if (!userData) return;
        const newDay = userData.progress.day + 1;
        const updatedProgress = { ...userData.progress, day: newDay };

        setUserData(prev => ({ ...prev, progress: updatedProgress }));

        await updateDoc(doc(db, "users", user.uid), {
            progress: updatedProgress
        });

        // Refresh task logic
        const dayTask = userData.analysis.plan?.daily_tasks?.find(t => t.day === newDay);
        setCurrentTask(dayTask);
        setIsTaskCompleted(updatedProgress.completedTasks.includes(newDay));
    };

    if (isLoading || loadingData || !userData) {
        return (
            <Layout>
                <div style={{ padding: '2rem', textAlign: 'center' }}>جاري تحضير مساحتك...</div>
            </Layout>
        );
    }



    const { analysis, progress } = userData;

    // Data Consistency Check (Legacy Data Fix)
    if (!analysis || !analysis.state) {
        return (
            <Layout>
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '1rem', color: 'var(--color-accent)' }}>تحديث ضروري</h2>
                    <p style={{ marginBottom: '2rem' }}>نحتاج لتحديث بياناتك لتتناسب مع النسخة الجديدة.</p>
                    <Button onClick={() => navigate('/assessment')}>
                        إعادة التقييم
                    </Button>
                </div>
            </Layout>
        );
    }

    // Safety / Emergency View (S6)
    if (analysis.state === 'S6' || analysis.emergency) {
        return (
            <Layout>
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-primary)' }}>
                    <h2 style={{ color: 'var(--color-error)', fontSize: '1.8rem', marginBottom: '1rem' }}>⚠️ طوارئ</h2>
                    <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>{analysis.message}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <Card style={{ backgroundColor: '#450a0a', border: '1px solid #7f1d1d' }}>
                            <h3 style={{ color: '#fca5a5' }}>أرقام الطوارئ</h3>
                            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>911</p>
                            <p>الطوارئ الأردنية</p>
                        </Card>
                        <Card style={{ backgroundColor: '#2a1a1a' }}>
                            <p>تذكر: هذا التطبيق للمساعدة الذاتية وليس بديلاً عن التدخل الطبي الطارئ.</p>
                        </Card>
                    </div>
                </div>
            </Layout>
        );
    }

    // Crisis / Burnout View (S5)
    // We show the plan, but with a strong warning banner? 
    // Or a dedicated view? User said: "Activate crisis protocol"
    // Our analysis mapped S5 to S1 tasks (Grounding), so standard view works, 
    // but let's add a specific Warning Banner.




    return (
        <Layout>
            <div style={{ padding: '0.5rem 0' }}>
                {/* Header Section */}
                {analysis.state === 'S5' && (
                    <div style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        border: '1px solid var(--color-error)',
                        borderRadius: '8px',
                        padding: '1rem',
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem'
                    }}>
                        <div style={{ color: 'var(--color-error)' }}>⚠️</div>
                        <p style={{ fontSize: '0.9rem', color: '#fca5a5' }}>
                            أنت تمر بحالة إنهاك شديد. تم تفعيل بروتوكول الأزمة: مهامك اليوم مخصصة فقط للتهدئة والأمان.
                        </p>
                    </div>
                )}

                <div style={{ marginBottom: '2rem', marginTop: '1rem' }}>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>اليوم {progress.day}</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>{analysis.opening}</p>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <span style={{
                            backgroundColor: 'rgba(139, 122, 240, 0.1)',
                            color: 'var(--color-accent)',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '0.85rem'
                        }}>
                            {analysis.label}
                        </span>
                        <span style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            color: 'var(--color-text-secondary)',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}>
                            <Star size={14} fill="currentColor" /> {progress.xp} XP
                        </span>
                    </div>
                </div>

                {/* Task Card */}
                <h3 style={{ marginBottom: '1rem' }}>مهمة اليوم</h3>
                {currentTask ? (
                    <Card style={{ position: 'relative', overflow: 'hidden' }}>
                        {isTaskCompleted && (
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundColor: 'rgba(16, 185, 129, 0.1)', // Success green tint
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 10,
                                backdropFilter: 'blur(2px)'
                            }}>
                                <div style={{ textAlign: 'center', color: 'var(--color-success)' }}>
                                    <CheckCircle size={48} style={{ marginBottom: '0.5rem' }} />
                                    <h3>أحسنت!</h3>
                                    <p>تم إنجاز مهمة اليوم</p>
                                </div>
                            </div>
                        )}

                        <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                            {currentTask.duration} • المرحلة {currentTask.stage}
                        </span>
                        <h2 style={{ fontSize: '1.4rem', marginTop: '0.5rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                            {currentTask.taskName || currentTask.task}
                        </h2>

                        <Button
                            variant="primary"
                            className="btn-full"
                            onClick={handleCompleteTask}
                            disabled={isTaskCompleted}
                        >
                            {isTaskCompleted ? 'تم الإكمال' : 'إكمال المهمة'}
                        </Button>


                    </Card>
                ) : (
                    <Card>
                        <p>لا توجد مهام إضافية لهذا اليوم.</p>
                    </Card>
                )}

                {/* Progress Arrow Visualization */}
                <div style={{ marginTop: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>رحلتك</h3>
                    <ProgressArrow
                        completedTasks={progress.completedTasks?.length || 0}
                        totalTasks={analysis.plan?.daily_tasks?.length || 7}
                    />
                </div>

                {/* Insights / Tips */}
                <div style={{ marginTop: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>رؤية لك</h3>
                    <Card style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                        <p style={{ margin: 0 }}>
                            {analysis.insights && analysis.insights[0] ? analysis.insights[0] : "تذكر أنك لست وحدك."}
                        </p>
                    </Card>
                </div>

                {/* Debug Controls */}
                <div style={{ marginTop: '3rem', borderTop: '1px solid #333', paddingTop: '1rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem' }}>أدوات المطور (للتجربة فقط)</p>
                    <Button variant="secondary" onClick={advanceDayDebug} style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                        [Debug] الانتقال لليوم التالي
                    </Button>
                </div>

            </div>
        </Layout>
    );
};

export default Plan;
