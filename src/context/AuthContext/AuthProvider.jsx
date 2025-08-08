import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';
import axios from 'axios';


const googleProvider = new GoogleAuthProvider()
const AuthProvider = ({children}) => {

    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email, password) => {
         setLoading(true);
         return signInWithEmailAndPassword(auth, email, password)
    }

    const signOutUser = () => {
        setLoading(true)
        return signOut(auth)
    }

    const signInWithGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, currentUser => {
            setLoading(false)
            if(currentUser?.email){
                const userData = {email: currentUser.email}
                axios.post("https://career-code-server-self.vercel.app/jwt", userData, {
                    withCredentials: true
                })
                .then(res => {
                    console.log("token",res.data)
                })
                .catch(error => console.log(error))
            }
            console.log(currentUser)
            setUser(currentUser);
        })
        return () => {
            unSubscribe();
        }
    }, [])

    const auhtInfo = {
        loading,
        user,
        createUser,
        signInUser,
        signOutUser,
        signInWithGoogle,
    }

    return (
        <AuthContext value={auhtInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;