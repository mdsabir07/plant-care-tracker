import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { AuthContext } from './AuthContexts';
import { auth } from '../firebase/firebase.config';
import axios from 'axios';  // You'll use axios to fetch user data from your server

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [serverUserData, setServerUserData] = useState(null); // Store server data here

    // Create user with email and password
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    // Sign in user
    const signInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    // Sign in with Google
    const signInWithGoogle = () => {
        return signInWithPopup(auth, googleProvider);
    }

    // Update user profile data
    const updateUser = async (updatedData) => {
        await updateProfile(auth.currentUser, updatedData);
        setUser({ ...auth.currentUser });
    }

    // Sign out user
    const logOut = () => {
        return signOut(auth);
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                axios.get(`https://b11a10-server-side-mdsabir07.vercel.app/users?email=${currentUser.email}`)
                    .then(response => {
                        const serverData = response.data[0];
                        setServerUserData(serverData);
                        setUser({
                            ...currentUser,
                            name: serverData.name,
                            photo: serverData.photo
                        });
                    })
                    .catch(error => {
                        console.error("Error fetching user data from server:", error);
                    });
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => {
            unSubscribe();
        }
    }, []);

    const userInfo = {
        user,
        setUser,
        createUser,
        signInUser,
        signInWithGoogle,
        logOut,
        updateUser,
        loading
    };

    return (
        <AuthContext.Provider value={userInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;