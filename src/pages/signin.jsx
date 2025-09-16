import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signInWithEmailAndPassword } from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';

const toastStyle = {
    background: '#111',
    color: '#fff',
    fontWeight: 'bold',
    borderRadius: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    fontSize: '1rem',
    letterSpacing: '0.5px',
};

const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignin = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast.success("Signed in successfully!", {
                icon: "✅",
                style: toastStyle,
                position: "top-center",
                autoClose: 1500,
                closeOnClick: true,
                hideProgressBar: false,
            });
            setTimeout(() => {
                navigate("/dummydata");
            }, 1500);
        } catch (error) {
            toast.error(error.message || "Sign in failed", {
                icon: "❌",
                style: toastStyle,
                position: "top-center",
                autoClose: 2000,
                closeOnClick: true,
                hideProgressBar: false,
            });
        }
    };

    const handleGoogleSignin = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            toast.success("Google sign-in successful!", {
                icon: "✅",
                style: toastStyle,
                position: "top-center",
                autoClose: 1500,
                closeOnClick: true,
                hideProgressBar: false,
            });
            setTimeout(() => {
                navigate("/dummydata");
            }, 1500);
        } catch (error) {
            toast.error(error.message || "Google sign-in failed", {
                icon: "❌",
                style: toastStyle,
                position: "top-center",
                autoClose: 2000,
                closeOnClick: true,
                hideProgressBar: false,
            });
        }
    };

    return (
        <div className='flex flex-col  justify-center '>
            <h1 className='text-xl font-bold '> Sign in to your account</h1>
            <form className='flex flex-col gap-4 mt-4' onSubmit={handleSignin}>
                <input
                    type='email'
                    placeholder='Email'
                    className='border p-2 rounded-md'
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type='password'
                    placeholder='Password'
                    className='border p-2 rounded-md'
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type='submit'
                    className='bg-black text-white p-2 rounded-md mt-4 hover:bg-gray-800  cursor-pointer transition duration-300'>Sign in</button>
            </form>
            <div className="flex items-center my-4">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="mx-4 text-gray-500">Or sign in with</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>
            <button
                type='button'
                onClick={handleGoogleSignin}
                className='flex items-center justify-center gap-2 bg-blue-500 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer transition duration-300'>
                <FcGoogle size={24} />
                Sign in with Google
            </button>
            <ToastContainer position="top-center" autoClose={1200} theme="dark" />
        </div>
    );
};

export default Signin;