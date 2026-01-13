// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyClJBVoIV0UqqPO2MNNHxbvdxL0dLrUPN4",
  authDomain: "condaty-app.firebaseapp.com",
  projectId: "condaty-app",
  storageBucket: "condaty-app.firebasestorage.app",
  messagingSenderId: "857176669078",
  appId: "1:857176669078:web:e34e92cb7173ba175bbbb7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
