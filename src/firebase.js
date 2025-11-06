// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAAxNdR4VLVAZdYlCzr4h50P5AzxK7nZWw",
  authDomain: "to-do-86484.firebaseapp.com",
  projectId: "to-do-86484",
  storageBucket: "to-do-86484.firebasestorage.app",
  messagingSenderId: "257473573039",
  appId: "1:257473573039:web:ccbb766bb6c16413cce45a",
  measurementId: "G-M27BWMQ8N2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export { db };
const analytics = getAnalytics(app);