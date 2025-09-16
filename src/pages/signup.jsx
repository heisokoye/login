import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { auth, googleProvider } from '../firebase';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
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

const Signup = () => {
    const [name, setName] = useState({ firstname: "", lastname: "" });
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            toast.success("Signed up successfully!", {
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
            toast.error(error.message || "Sign up failed", {
                icon: "❌",
                style: toastStyle,
                position: "top-center",
                autoClose: 2000,
                closeOnClick: true,
                hideProgressBar: false,
            });
        }
    };

    const handleGoogleSignup = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
            toast.success("Google sign-up successful!", {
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
            toast.error(error.message || "Google sign-up failed", {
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
            <h1 className='text-xl font-bold '> Create an account</h1>
            <form className='flex flex-col gap-4 mt-4' onSubmit={handleSignup}>
                <input
                    type='text'
                    placeholder='First Name'
                    className='border p-2 rounded-md'
                    value={name.firstname}
                    onChange={(e) => setName({ ...name, firstname: e.target.value })}
                    required
                />
                <input
                    type='text'
                    placeholder='Last Name'
                    className='border p-2 rounded-md'
                    value={name.lastname}
                    onChange={(e) => setName({ ...name, lastname: e.target.value })}
                    required
                />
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
                    className='bg-black text-white p-2 rounded-md mt-4 hover:bg-gray-800  cursor-pointer transition duration-300'>Sign up</button>
            </form>
            <div className="flex items-center my-4">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="mx-4 text-gray-500">Or sign up with</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>
            <button
                type='button'
                onClick={handleGoogleSignup}
                className='flex items-center justify-center gap-2 bg-blue-500 text-white p-2 rounded-md hover:bg-blue-700 cursor-pointer transition duration-300'>
                <FcGoogle size={24} />
                Sign up with Google
            </button>
            <ToastContainer position="top-center" autoClose={1200} theme="dark" />
        </div>
    );
};

export default Signup;