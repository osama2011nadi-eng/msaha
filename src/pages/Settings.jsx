import React from 'react';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import { useSettings } from '../context/SettingsContext';
import { User, Moon, Sun, Volume2, VolumeX, Globe, Palette, Check } from 'lucide-react';

const Settings = () => {
    const { user } = useAuth();
    const {
        settings,
        toggleTheme,
        toggleSound,
        toggleLanguage,
        setAccentColor
    } = useSettings();

    const { theme, soundEnabled, language, accentColor } = settings;

    const colors = [
        { name: 'ذهبي (الافتراضي)', value: '#e2b714' },
        { name: 'أزرق سماوي', value: '#3b82f6' },
        { name: 'زمردي', value: '#10b981' },
        { name: 'بلم', value: '#8b5cf6' },
        { name: 'وردي', value: '#f43f5e' },
        { name: 'برتقالي', value: '#f97316' },
    ];

    return (
        <Layout>
            <div style={{ padding: '0.5rem 0' }}>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>الإعدادات</h1>

                {/* Profile Section */}
                <section style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>الملف الشخصي</h3>
                    <Card style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            width: '50px', height: '50px', borderRadius: '50%',
                            background: 'var(--color-bg-secondary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '2px solid var(--color-accent)'
                        }}>
                            <User size={24} color="var(--color-accent)" />
                        </div>
                        <div>
                            <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{user?.email?.split('@')[0] || 'مستخدم'}</p>
                            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{user?.email}</p>
                        </div>
                    </Card>
                </section>

                {/* Appearance Section */}
                <section style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>المظهر</h3>
                    <Card>
                        {/* Theme Toggle */}
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-bg-primary)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                                <span>الوضع {theme === 'dark' ? 'الداكن' : 'الفاتح'}</span>
                            </div>
                            <div
                                onClick={toggleTheme}
                                style={{
                                    width: '50px', height: '28px',
                                    backgroundColor: 'var(--color-bg-secondary)',
                                    borderRadius: '14px',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    transition: '0.3s'
                                }}
                            >
                                <div style={{
                                    width: '24px', height: '24px',
                                    backgroundColor: 'var(--color-accent)',
                                    borderRadius: '50%',
                                    position: 'absolute',
                                    top: '2px',
                                    left: theme === 'dark' ? '2px' : '24px',
                                    transition: '0.3s'
                                }} />
                            </div>
                        </div>

                        {/* Color Picker */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                <Palette size={20} />
                                <span>لون التطبيق</span>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                {colors.map((c) => (
                                    <button
                                        key={c.value}
                                        onClick={() => setAccentColor(c.value)}
                                        title={c.name}
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            backgroundColor: c.value,
                                            border: accentColor === c.value ? '3px solid var(--color-text-primary)' : 'none',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'transform 0.2s'
                                        }}
                                    >
                                        {accentColor === c.value && <Check size={20} color="white" dropShadow="0 0 2px black" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Card>
                </section>

                {/* Preferences Section */}
                <section>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>تفضيلات التطبيق</h3>
                    <Card>
                        {/* Sound Toggle */}
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-bg-primary)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                                <span>الأصوات والمؤثرات</span>
                            </div>
                            <div
                                onClick={toggleSound}
                                style={{
                                    width: '50px', height: '28px',
                                    backgroundColor: 'var(--color-bg-secondary)',
                                    borderRadius: '14px',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    transition: '0.3s'
                                }}
                            >
                                <div style={{
                                    width: '24px', height: '24px',
                                    backgroundColor: soundEnabled ? 'var(--color-success)' : 'var(--color-text-secondary)',
                                    borderRadius: '50%',
                                    position: 'absolute',
                                    top: '2px',
                                    left: soundEnabled ? '24px' : '2px', // LTR switch logic? we are RTL mainly
                                    // let's stick to consistent toggle logic
                                    transform: 'translateX(0)',
                                    transition: '0.3s'
                                }} />
                            </div>
                        </div>

                        {/* Language Toggle */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Globe size={20} />
                                <span>اللغة / Language</span>
                            </div>
                            <Button variant="outline" onClick={toggleLanguage} style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                                {language === 'ar' ? 'English' : 'العربية'}
                            </Button>
                        </div>
                    </Card>
                </section>
            </div>
        </Layout>
    );
};

export default Settings;
