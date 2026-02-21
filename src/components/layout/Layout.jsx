import React, { useState, useEffect } from 'react';
import Header from './Header';
import Background from './Background';
import Avatar from '../ui/Avatar';
import styles from './Layout.module.css';
import VoiceCompanion from '../features/VoiceCompanion';
import { useAuth } from '../../hooks/useAuth';
import { db } from '../../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

const Layout = ({ children }) => {
    const [isVoiceOpen, setIsVoiceOpen] = useState(false);
    const { user } = useAuth();
    const [userAnalysis, setUserAnalysis] = useState(null);
    const [userProgress, setUserProgress] = useState(null);
    const [currentTask, setCurrentTask] = useState(null);

    // Fetch latest analysis and progress for the voice companion
    useEffect(() => {
        const fetchUserData = async () => {
            if (user) {
                try {
                    const docSnap = await getDoc(doc(db, "users", user.uid));
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setUserAnalysis(data.analysis);
                        setUserProgress(data.progress);

                        // Find current task
                        if (data.analysis?.plan?.daily_tasks && data.progress?.day) {
                            const task = data.analysis.plan.daily_tasks.find(t => t.day === data.progress.day);
                            setCurrentTask(task);
                        }
                    }
                } catch (e) {
                    console.error("Error fetching data for voice", e);
                }
            }
        };
        fetchUserData();
    }, [user, isVoiceOpen]);

    return (
        <div className={styles.container}>
            {/* Beta Banner */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                backgroundColor: '#EF4444', // Red-500
                color: 'white',
                textAlign: 'center',
                padding: '4px',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                zIndex: 9999,
                direction: 'rtl'
            }}>
                نسخة تجريبية
            </div>

            <Background />

            {/* Adjusted Header to not be hidden by banner */}
            <div style={{ marginTop: '25px' }}>
                <Header />
            </div>

            <main className={styles.main}>
                {children}
            </main>

            {/* Companion Avatar - Clickable */}
            <div
                style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 50, cursor: 'pointer' }}
                onClick={() => setIsVoiceOpen(true)}
            >
                <Avatar mood="neutral" />
                <div style={{
                    position: 'absolute',
                    top: -5, right: -5,
                    width: '12px', height: '12px',
                    backgroundColor: '#10B981',
                    borderRadius: '50%',
                    border: '2px solid #000'
                }} />
            </div>

            {isVoiceOpen && (
                <VoiceCompanion
                    userState={userAnalysis}
                    userProgress={userProgress}
                    currentTask={currentTask}
                    onClose={() => setIsVoiceOpen(false)}
                />
            )}
        </div>
    );
};

export default Layout;
