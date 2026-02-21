import { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth'; // Fix import
import { doc, getDoc } from 'firebase/firestore';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [intakeDone, setIntakeDone] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            setIsAuthenticated(!!currentUser);

            if (currentUser) {
                // Fetch User Data from Firestore to check intake_done
                try {
                    const userDoc = await getDoc(doc(db, "users", currentUser.uid));
                    if (userDoc.exists() && userDoc.data().intake_done) {
                        setIntakeDone(true);
                    } else {
                        setIntakeDone(false);
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                    // Fallback or handle connection error
                }
            } else {
                setIntakeDone(false);
            }

            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const logout = async () => {
        try {
            await signOut(auth);
            // State updates handled by onAuthStateChanged
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    const completeIntake = () => {
        setIntakeDone(true);
        // Note: Actual Firestore update happens in Assessment component
    };

    return {
        user,
        isAuthenticated,
        intakeDone,
        isLoading,
        logout,
        completeIntake
    };
};
