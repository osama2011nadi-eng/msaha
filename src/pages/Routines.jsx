import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';
import { db } from '../lib/firebase';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { Plus, Trash2, Clock, CheckCircle } from 'lucide-react';

const Routines = () => {
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [routines, setRoutines] = useState([]);
    const [newRoutine, setNewRoutine] = useState('');
    const [newTime, setNewTime] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Load Routines
    useEffect(() => {
        if (!user) return;
        const fetchRoutines = async () => {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setRoutines(data.routines || []);
            }
        };
        fetchRoutines();
    }, [user]);

    const handleAddRoutine = async (e) => {
        e.preventDefault();
        if (!newRoutine.trim() || isSubmitting) return;

        setIsSubmitting(true);
        const item = {
            id: Date.now().toString(),
            title: newRoutine,
            time: newTime || null,
            createdAt: new Date().toISOString()
        };

        try {
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                routines: arrayUnion(item)
            });
            setRoutines(prev => [...prev, item]);
            setNewRoutine('');
            setNewTime('');
        } catch (error) {
            console.error("Error adding routine:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (item) => {
        try {
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                routines: arrayRemove(item)
            });
            setRoutines(prev => prev.filter(r => r.id !== item.id));
        } catch (error) {
            console.error("Error deleting routine:", error);
        }
    };

    const handleToggleRoutine = async (routine) => {
        try {
            const today = new Date().toISOString().split('T')[0];
            const isCompleted = routine.lastCompletedDate === today;

            // Toggle Logic
            const newDate = isCompleted ? null : today;

            const updatedRoutines = routines.map(r =>
                r.id === routine.id ? { ...r, lastCompletedDate: newDate } : r
            );

            // Optimistic UI Update
            setRoutines(updatedRoutines);

            // Firestore Update
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                routines: updatedRoutines
            });

        } catch (error) {
            console.error("Error toggling routine:", error);
            // Revert on error? For now just log
        }
    };

    if (isLoading) return <Layout><div>Loading...</div></Layout>;

    return (
        <Layout>
            <div style={{ padding: '0.5rem 0' }}>
                <h1 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>روتينك اليومي</h1>

                {/* Add Routine Form */}
                <Card style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>إضافة روتين جديد</h3>
                    <form onSubmit={handleAddRoutine} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="ماذا تريد أن تفعل؟ (مثلاً: قراءة قرآن، رياضة...)"
                            value={newRoutine}
                            onChange={(e) => setNewRoutine(e.target.value)}
                            style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                border: '1px solid var(--color-bg-secondary)',
                                background: 'rgba(255,255,255,0.05)',
                                color: 'var(--color-text-primary)',
                                outline: 'none'
                            }}
                        />

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <input
                                type="time"
                                value={newTime}
                                onChange={(e) => setNewTime(e.target.value)}
                                style={{
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    border: '1px solid var(--color-bg-secondary)',
                                    background: 'rgba(255,255,255,0.05)',
                                    color: 'var(--color-text-primary)',
                                    outline: 'none',
                                    flex: 1
                                }}
                            />
                            <Button
                                type="submit"
                                variant="primary"
                                disabled={!newRoutine.trim() || isSubmitting}
                                style={{ flex: 1 }}
                            >
                                <Plus size={20} />
                                <span>إضافة</span>
                            </Button>
                        </div>
                    </form>
                </Card>

                {/* List of Routines */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {routines.length === 0 ? (
                        <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', padding: '2rem' }}>
                            <p>لا يوجد روتين مضاف حالياً.</p>
                            <p style={{ fontSize: '0.9rem' }}>أضف عاداتك اليومية لتتابعها هنا.</p>
                        </div>
                    ) : (
                        routines.map((routine) => {
                            // Check if completed today
                            const today = new Date().toISOString().split('T')[0];
                            const isCompleted = routine.lastCompletedDate === today;

                            return (
                                <Card
                                    key={routine.id}
                                    onClick={() => handleToggleRoutine(routine)}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '1.2rem',
                                        borderRight: isCompleted ? '4px solid var(--color-success)' : '4px solid var(--color-accent)',
                                        cursor: 'pointer',
                                        opacity: isCompleted ? 0.6 : 1,
                                        transition: 'all 0.2s ease',
                                        background: isCompleted ? 'rgba(16, 185, 129, 0.05)' : 'var(--color-bg-card)'
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{
                                            width: '24px',
                                            height: '24px',
                                            borderRadius: '50%',
                                            border: isCompleted ? 'none' : '2px solid var(--color-text-secondary)',
                                            backgroundColor: isCompleted ? 'var(--color-success)' : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'all 0.2s'
                                        }}>
                                            {isCompleted && <CheckCircle size={16} color="white" />}
                                        </div>

                                        <div>
                                            <h3 style={{
                                                fontSize: '1.1rem',
                                                marginBottom: '0.3rem',
                                                textDecoration: isCompleted ? 'line-through' : 'none'
                                            }}>
                                                {routine.title}
                                            </h3>
                                            {routine.time && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                                                    <Clock size={14} />
                                                    <span>{routine.time}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(routine);
                                        }}
                                        style={{
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            border: 'none',
                                            color: 'var(--color-error)',
                                            padding: '0.8rem',
                                            borderRadius: '50%',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </Card>
                            );
                        })
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default Routines;
