import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import { Shield, BookOpen, Wind, Activity, ArrowLeft } from 'lucide-react';
import BreathingExercise from '../components/tools/BreathingExercise';

const DistressTools = () => {
    const [activeTool, setActiveTool] = useState(null);
    const [activeCategory, setActiveCategory] = useState(null);

    const categories = [
        {
            id: 'routine_weakness',
            title: 'تمارين استرخاء وتفريغ',
            icon: <Activity size={24} />,
            tools: [
                { id: 'relaxation', title: 'جلسة الاسترخاء', type: 'breathing' }
            ]
        },
        {
            id: 'crisis',
            title: 'ثلجية الضيق',
            icon: <Shield size={24} />,
            tools: [
                { id: 'grounding', title: 'تمرين التجذر', type: 'text' }
            ]
        }
    ];

    const renderTool = () => {
        if (activeTool?.id === 'relaxation') {
            return <BreathingExercise onClose={() => setActiveTool(null)} />;
        }
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <p>هذا التمرين قيد التطوير.</p>
                <button onClick={() => setActiveTool(null)} style={{ background: 'none', border: 'none', color: 'var(--color-accent)', cursor: 'pointer' }}>
                    عودة
                </button>
            </div>
        );
    };

    return (
        <Layout>
            <div style={{ padding: '0.5rem 0' }}>
                {!activeTool ? (
                    <>
                        <h1 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>ثلجية الضيق</h1>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {categories.map(cat => (
                                <div key={cat.id}>
                                    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {cat.icon}
                                        {cat.title}
                                    </h2>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                                        {cat.tools.map(tool => (
                                            <Card
                                                key={tool.id}
                                                onClick={() => setActiveTool(tool)}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    padding: '1.5rem',
                                                    cursor: 'pointer',
                                                    background: 'var(--color-bg-card)',
                                                    transition: 'transform 0.2s ease'
                                                }}
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                    <div style={{
                                                        padding: '0.5rem',
                                                        borderRadius: '12px',
                                                        backgroundColor: 'rgba(139, 122, 240, 0.1)',
                                                        color: 'var(--color-accent)'
                                                    }}>
                                                        <Wind size={20} />
                                                    </div>
                                                    <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{tool.title}</span>
                                                </div>
                                                <ArrowLeft size={20} style={{ opacity: 0.5 }} />
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div style={{ marginTop: '1rem' }}>
                        <button
                            onClick={() => setActiveTool(null)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-text-secondary)',
                                marginBottom: '2rem',
                                cursor: 'pointer'
                            }}
                        >
                            <ArrowLeft size={20} style={{ transform: 'rotate(180deg)' }} />
                            عودة إلى الأدوات
                        </button>
                        {renderTool()}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default DistressTools;
