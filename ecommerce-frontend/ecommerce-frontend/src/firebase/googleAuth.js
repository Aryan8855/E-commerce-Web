import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "./config";

const googleProvider = new GoogleAuthProvider();

// Add additional scopes if needed
googleProvider.addScope('profile');
googleProvider.addScope('email');

// Optional: Set custom parameters
googleProvider.setCustomParameters({
  prompt: "select_account"
});

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user already exists in Firestore
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (!userDoc.exists()) {
      // Create new user in Firestore
      const userData = {
        name: user.displayName,
        email: user.email,
        phone: user.phoneNumber || '',
        address: '',
        city: '',
        pincode: '',
        profileCompletion: 0,
        profileCompleted: false,
        signupMethod: 'google',
        createdAt: new Date().toISOString(),
        uid: user.uid,
        photoURL: user.photoURL || ''
      };
      
      await setDoc(doc(db, 'users', user.uid), userData);
      
      // Store in localStorage
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('currentUser', JSON.stringify(userData));
      
      return { user: userData, isNewUser: true };
    } else {
      // User exists, return existing data
      const userData = userDoc.data();
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('currentUser', JSON.stringify(userData));
      
      return { user: userData, isNewUser: false };
    }
  } catch (error) {
    console.error('Google sign-in error:', error);
    throw error;
  }
};