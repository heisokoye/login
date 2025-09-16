// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBi1vcBlSYHR-5xz4wKdBb3Hc8qCnSLbGM",
  authDomain: "login-7853b.firebaseapp.com",
  projectId: "login-7853b",
  storageBucket: "login-7853b.appspot.com",
  messagingSenderId: "681005248314",
  appId: "1:681005248314:web:fa999ae3a6b3f16416ea03",
  measurementId: "G-6ZGFLHR5L0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();