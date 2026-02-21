import React, { useState } from 'react';
import { Sparkles, Menu, X, Home, User, LogOut, Wind } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from '../../hooks/useAuth'; // To get user email
import styles from './Layout.module.css';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Simple check for visibility
    const isAuthPage = location.pathname === '/login' || location.pathname === '/';

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setIsMenuOpen(false);
            navigate('/login');
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    if (isAuthPage) return null;

    return (
        <>
            <header className={styles.header}>
                <div className={styles.logoContainer}>
                    <button
                        onClick={() => setIsMenuOpen(true)}
                        className={styles.iconButton}
                        style={{ marginRight: '0', marginLeft: '0.5rem' }}
                    >
                        <Menu size={24} />
                    </button>
                    <div className={styles.logoIcon} style={{ background: 'transparent' }}>
                        {/* Keeping text only, or icon if preferred */}
                    </div>
                </div>

                <div className={styles.logoContainer} style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
                    <Sparkles size={20} color="var(--color-accent)" style={{ marginLeft: '0.5rem' }} />
                    <span className={styles.logoText}>مساحة</span>
                </div>

                <div style={{ width: '24px' }}></div> {/* Spacer for balance */}
            </header>

            {/* Side Menu Overlay */}
            {isMenuOpen && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        zIndex: 1000,
                        display: 'flex',
                        justifyContent: 'flex-start', // RTL: Menu slides from Right usually, but icon is on Right? Let's assume Right side drawer for Arabic
                        direction: 'rtl'
                    }}
                    onClick={() => setIsMenuOpen(false)}
                >
                    <div
                        style={{
                            width: '80%',
                            maxWidth: '300px',
                            backgroundColor: 'var(--color-bg-card)',
                            height: '100%',
                            padding: '2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-4px 0 20px rgba(0,0,0,0.3)',
                            position: 'relative'
                        }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
                            <button onClick={() => setIsMenuOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
                                <X size={24} />
                            </button>
                        </div>

                        {/* Profile Section */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '3rem' }}>
                            <div style={{
                                width: '60px', height: '60px', borderRadius: '50%',
                                background: 'var(--color-bg-secondary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1rem',
                                border: '2px solid var(--color-accent)'
                            }}>
                                <User size={30} color="var(--color-accent)" />
                            </div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>مرحباً بك</h3>
                            <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                {user?.email || 'User'}
                            </p>
                        </div>

                        {/* Menu Links */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button
                                onClick={() => { navigate('/'); setIsMenuOpen(false); }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '1rem', borderRadius: '12px',
                                    background: 'var(--color-bg-secondary)', border: 'none',
                                    color: 'var(--color-text-primary)', cursor: 'pointer',
                                    fontSize: '1rem'
                                }}
                            >
                                <Home size={20} />
                                <span>المنزل (البداية)</span>
                            </button>

                            <button
                                onClick={() => { navigate('/routines'); setIsMenuOpen(false); }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '1rem', borderRadius: '12px',
                                    background: 'var(--color-bg-secondary)', border: 'none',
                                    color: 'var(--color-text-primary)', cursor: 'pointer',
                                    fontSize: '1rem'
                                }}
                            >
                                <Sparkles size={20} />
                                <span>إضافة روتين</span>
                            </button>
                            <button
                                onClick={() => { navigate('/settings'); setIsMenuOpen(false); }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '1rem', borderRadius: '12px',
                                    background: 'var(--color-bg-secondary)', border: 'none',
                                    color: 'var(--color-text-primary)', cursor: 'pointer',
                                    fontSize: '1rem'
                                }}
                            >
                                <User size={20} />
                                <span>الإعدادات</span>
                            </button>

                            <button
                                onClick={() => { navigate('/distress-tools'); setIsMenuOpen(false); }}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '1rem', borderRadius: '12px',
                                    background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)',
                                    color: 'var(--color-text-primary)', cursor: 'pointer',
                                    fontSize: '1rem',
                                    marginTop: 'auto'
                                }}
                            >
                                <Wind size={20} color="#3b82f6" />
                                <span>ثلجية الضيق</span>
                            </button>
                        </div>

                        {/* Logout at bottom */}
                        <button
                            onClick={handleLogout}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '1rem',
                                padding: '1rem', borderRadius: '12px',
                                background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--color-error)',
                                color: 'var(--color-error)', cursor: 'pointer',
                                fontSize: '1rem', marginTop: 'auto'
                            }}
                        >
                            <LogOut size={20} />
                            <span>تسجيل خروج</span>
                        </button>

                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
