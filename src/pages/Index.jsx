import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useSettings } from '../context/SettingsContext';
import Button from '../components/ui/Button';
import { Moon, Sun, Globe } from 'lucide-react';

const Index = () => {
    const navigate = useNavigate();
    const { isAuthenticated, intakeDone, isLoading } = useAuth();
    const { settings, toggleTheme, toggleLanguage } = useSettings();

    // Use Context Values
    const { theme, language: lang } = settings;

    // Loading State
    if (isLoading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'var(--color-accent)' }}>...</span>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'var(--color-accent)' }}>...</span>
            </div>
        );
    }

    // Auto-redirect ONLY if user landed here by back button but should be inside
    // For this specific request: "Start" button must be clicked to proceed to Login
    // But if already logged in? User requested "Start button -> Login Page -> Continue"
    // So we primarily show landing.

    const handleStart = () => {
        if (isAuthenticated) {
            // If already authenticated:
            // 1. If intake done -> Plan
            // 2. If intake not done -> Assessment
            if (intakeDone) {
                navigate('/plan');
            } else {
                navigate('/assessment');
            }
        } else {
            // Not authenticated -> Login
            navigate('/login');
        }
    };

    // Add keyframes for animations
    const styles = `
    @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
        100% { transform: translateY(0px); }
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse-glow {
        0% { box-shadow: 0 10px 30px var(--color-accent-subtle); }
        50% { box-shadow: 0 10px 50px rgba(139, 122, 240, 0.4); }
        100% { box-shadow: 0 10px 30px var(--color-accent-subtle); }
    }
    `;

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            padding: '2rem',
            overflow: 'hidden'
        }}>
            <style>{styles}</style>

            {/* Background Decor */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                left: '-10%',
                width: '50%',
                height: '50%',
                background: 'radial-gradient(circle, var(--color-accent-subtle) 0%, transparent 70%)',
                zIndex: -1,
                opacity: 0.5
            }} />

            {/* Top Bar */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                position: 'absolute',
                top: 0,
                left: 0,
                padding: '1.5rem 2rem',
                zIndex: 10
            }}>
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    style={{
                        background: 'var(--color-bg-card)',
                        border: '1px solid var(--color-bg-secondary)',
                        color: 'var(--color-text-primary)',
                        padding: '0.5rem',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s',
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </button>

                {/* Language Toggle */}
                <button
                    onClick={toggleLanguage}
                    style={{
                        background: 'var(--color-bg-card)',
                        border: '1px solid var(--color-bg-secondary)',
                        color: 'var(--color-text-primary)',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.9rem',
                        transition: 'transform 0.2s',
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <Globe size={18} />
                    {lang === 'ar' ? 'English' : 'عربي'}
                </button>
            </div>

            {/* Center Content */}
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                zIndex: 1
            }}>
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '30px',
                    backgroundColor: 'var(--color-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                    animation: 'float 6s ease-in-out infinite, pulse-glow 3s infinite'
                }}>
                    <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                </div>

                <h1 style={{
                    fontSize: '3rem',
                    marginBottom: '0.5rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, var(--color-text-primary) 0%, var(--color-text-secondary) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'fadeIn 1s ease-out 0.2s backwards'
                }}>
                    {lang === 'ar' ? 'مساحة' : 'Masaha'}
                </h1>

                <p style={{
                    fontSize: '1.3rem',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '4rem',
                    maxWidth: '350px',
                    lineHeight: '1.6',
                    animation: 'fadeIn 1s ease-out 0.5s backwards'
                }}>
                    {lang === 'ar' ? 'مكانك الهادئ لفهم مشاعرك.' : 'Your quiet place to understand your feelings.'}
                </p>

                <Button
                    variant="primary"
                    onClick={handleStart}
                    style={{
                        padding: '1.2rem 5rem',
                        fontSize: '1.3rem',
                        borderRadius: '50px',
                        animation: 'fadeIn 1s ease-out 0.8s backwards',
                        boxShadow: '0 8px 20px -5px var(--color-accent-subtle)'
                    }}
                >
                    {lang === 'ar' ? 'ابدأ' : 'Start'}
                </Button>
            </div>

            <div style={{
                textAlign: 'center',
                fontSize: '0.8rem',
                color: 'var(--color-text-secondary)',
                opacity: 0.7,
                animation: 'fadeIn 1s ease-out 1.2s backwards'
            }}>
                v1.1.0
            </div>
        </div>
    );
};

export default Index;
