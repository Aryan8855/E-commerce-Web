// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAzTSKvGPIYelkGM0Vx-q4MPGFVCzCCVfU",
  authDomain: "e-commerce-179b5.firebaseapp.com",
  projectId: "e-commerce-179b5",
  storageBucket: "e-commerce-179b5.firebasestorage.app",
  messagingSenderId: "1024563931199",
  appId: "1:1024563931199:web:62c5c474c060bbf50cf08a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Firebase Storage and get a reference to the service
export const storage = getStorage(app);

export default app;