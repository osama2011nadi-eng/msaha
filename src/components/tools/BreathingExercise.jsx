import React, { useState, useEffect } from 'react';
import { Wind, Circle, Play, ArrowRight, UserCircle } from 'lucide-react';
import Button from '../ui/Button';

const BreathingExercise = ({ onClose }) => {
    const patterns = [
        {
            name: 'Resonance Breathing',
            title: 'تنفّس البطيء المُنظَّم',
            description: 'الأقوى علميًا للتهدئة السريعة. يرفع نشاط العصب الحائر.',
            phases: [
                { type: 'inhale', duration: 4, text: 'شهيق' },
                { type: 'exhale', duration: 6, text: 'زفير' }
            ]
        },
        {
            name: 'Box Breathing',
            title: 'تنفّس الصندوق',
            description: 'ممتاز للتركيز وضبط الانفعال. ينظّم الإيقاع ويعطي إحساس سيطرة.',
            phases: [
                { type: 'inhale', duration: 4, text: 'شهيق' },
                { type: 'hold', duration: 4, text: 'حبس' },
                { type: 'exhale', duration: 4, text: 'زفير' },
                { type: 'hold', duration: 4, text: 'حبس' }
            ]
        },
        {
            name: 'Physiological Sigh',
            title: 'الزفير الممتد',
            description: 'أسرع زر إطفاء للتوتر. يفرّغ الهواء المحتبس ويقلل فرط الاستثارة بسرعة.',
            instruction: 'شهيق من الأنف حتى 70-80% → شهيق صغير إضافي سريع → زفير طويل جدًا من الفم (6-10 ثواني) → توقف طبيعي 1-2 ثانية',
            phases: [
                { type: 'inhale', duration: 2, text: 'شهيق أول' },
                { type: 'quick-inhale', duration: 1, text: 'شهيق إضافي' },
                { type: 'exhale', duration: 8, text: 'زفير طويل' },
                { type: 'pause', duration: 2, text: 'توقف' }
            ]
        }
    ];

    const [pattern] = useState(() => patterns[Math.floor(Math.random() * patterns.length)]);
    const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
    const [timeLeftInPhase, setTimeLeftInPhase] = useState(pattern.phases[0].duration);
    const [isActive, setIsActive] = useState(false);
    const [sessionTime, setSessionTime] = useState(300); // 5 minutes

    const currentPhase = pattern.phases[currentPhaseIndex];

    useEffect(() => {
        let timer;
        if (isActive && sessionTime > 0) {
            timer = setInterval(() => {
                setSessionTime(prev => prev - 1);
                setTimeLeftInPhase(prev => {
                    if (prev <= 1) {
                        const nextIndex = (currentPhaseIndex + 1) % pattern.phases.length;
                        setCurrentPhaseIndex(nextIndex);
                        return pattern.phases[nextIndex].duration;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [isActive, currentPhaseIndex, pattern.phases, sessionTime]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Calculate animation scale based on phase
    const getScale = () => {
        if (!isActive) return 1;
        if (currentPhase.type === 'inhale') return 1.5;
        if (currentPhase.type === 'exhale') return 1;
        return currentPhase.type === 'hold' ? (currentPhaseIndex === 1 ? 1.5 : 1) : 1;
    };

    const getPhaseColor = () => {
        if (currentPhase.type === 'inhale' || currentPhase.type === 'quick-inhale') return 'var(--color-accent)';
        if (currentPhase.type === 'exhale') return 'var(--color-success)';
        return 'var(--color-text-secondary)';
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            textAlign: 'center',
            padding: '2rem',
            background: 'var(--color-bg-card)',
            borderRadius: '24px',
            border: '1px solid var(--color-bg-secondary)',
            gap: '2rem'
        }}>
            <div style={{ marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>{pattern.title}</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', maxWidth: '300px' }}>{pattern.description}</p>
                {pattern.instruction && (
                    <p style={{
                        fontSize: '0.85rem',
                        color: 'var(--color-text-primary)',
                        marginTop: '0.8rem',
                        padding: '0.8rem',
                        background: 'rgba(139, 122, 240, 0.1)',
                        borderRadius: '12px',
                        lineHeight: '1.6'
                    }}>
                        {pattern.instruction}
                    </p>
                )}
            </div>

            <div style={{
                position: 'relative',
                width: '200px',
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {/* Outer Glow */}
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: getPhaseColor(),
                    opacity: 0.1,
                    transform: `scale(${getScale() * 1.2})`,
                    transition: `transform ${currentPhase.duration}s linear`
                }} />

                {/* Main Circle */}
                <div style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    border: `4px solid ${getPhaseColor()}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `scale(${getScale()})`,
                    transition: `transform ${currentPhase.duration}s linear`,
                    backgroundColor: 'rgba(255,255,255,0.02)'
                }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{isActive ? currentPhase.text : <Wind size={40} />}</span>
                    {isActive && <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>{timeLeftInPhase}s</span>}
                </div>
            </div>

            <div style={{ width: '100%' }}>
                {!isActive ? (
                    <Button variant="primary" onClick={() => setIsActive(true)} style={{ width: '200px' }}>
                        <Play size={20} style={{ marginLeft: '8px' }} />
                        ابدأ الجلسة
                    </Button>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-text-primary)' }}>
                            الوقت المتبقي: {formatTime(sessionTime)}
                        </div>
                        <Button variant="secondary" onClick={() => setIsActive(false)}>
                            إيقاف مؤقت
                        </Button>
                    </div>
                )}
            </div>

            <button
                onClick={onClose}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    marginTop: '1rem'
                }}
            >
                إغلاق
            </button>
        </div>
    );
};

export default BreathingExercise;
