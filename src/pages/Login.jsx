import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { auth, db } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const Login = () => {
    const navigate = useNavigate();
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Helper to translate Firebase errors
    const getErrorMessage = (code) => {
        switch (code) {
            case 'auth/invalid-email': return 'البريد الإلكتروني غير صحيح';
            case 'auth/user-disabled': return 'تم تعطيل هذا الحساب';
            case 'auth/user-not-found': return 'لا يوجد حساب بهذا البريد';
            case 'auth/wrong-password': return 'كلمة المرور غير صحيحة';
            case 'auth/email-already-in-use': return 'البريد مستخدم بالفعل';
            case 'auth/weak-password': return 'كلمة المرور ضعيفة (يجب أن تكون 6 أحرف على الأقل)';
            default: return 'حدث خطأ، حاول مرة أخرى';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) return;

        setLoading(true);
        setError('');

        try {
            let userCredential;

            if (isRegistering) {
                // REGISTER
                console.log("Step 1: Starting createUserWithEmailAndPassword...");
                userCredential = await createUserWithEmailAndPassword(auth, email, password);
                console.log("Step 2: User created successfully:", userCredential.user.uid);

                // Create initial user doc
                console.log("Step 3: Creating Firestore document...");
                await setDoc(doc(db, "users", userCredential.user.uid), {
                    email: email,
                    createdAt: serverTimestamp(),
                    intake_done: false
                });
                console.log("Step 4: Firestore document created. Navigating...");

                // New users go to Assessment
                navigate('/assessment');

            } else {
                // LOGIN
                userCredential = await signInWithEmailAndPassword(auth, email, password);

                // Check where to go
                const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
                if (userDoc.exists() && userDoc.data().intake_done) {
                    navigate('/plan');
                } else {
                    navigate('/assessment');
                }
            }

        } catch (err) {
            console.error(err);
            setError(getErrorMessage(err.code));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                minHeight: '80vh',
                gap: '2rem'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--color-accent)' }}>
                        {isRegistering ? 'حساب جديد' : 'مرحباً بك'}
                    </h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        {isRegistering ? 'ابدأ رحلتك معنا في مساحة' : 'سجل دخولك للمتابعة'}
                    </p>
                </div>

                <Card>
                    <form onSubmit={handleSubmit}>
                        <Input
                            label="البريد الإلكتروني"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="كلمة المرور"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {error && <p style={{ color: 'var(--color-error)', fontSize: '0.9rem', marginTop: '0.5rem' }}>{error}</p>}

                        <div style={{ marginTop: '2rem' }}>
                            <Button type="submit" variant="primary" className="btn-full" disabled={loading}>
                                {loading ? 'جاري التنفيذ...' : (isRegistering ? 'إنشاء حساب' : 'تسجيل الدخول')}
                            </Button>
                        </div>
                    </form>
                </Card>

                <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                    <p>
                        {isRegistering ? 'لديك حساب بالفعل؟ ' : 'ليس لديك حساب؟ '}
                        <button
                            onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-accent)',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                padding: 0
                            }}
                        >
                            {isRegistering ? 'تسجيل الدخول' : 'أنشئ حساباً جديداً'}
                        </button>
                    </p>
                </div>
            </div>
        </Layout>
    );
};

export default Login;
