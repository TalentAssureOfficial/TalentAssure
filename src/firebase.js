import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDp5W7vN1xAAQcSl8QU4X7dX2GgkItpne8",
  authDomain: "talentassure.firebaseapp.com",
  projectId: "talentassure",
  storageBucket: "talentassure.firebasestorage.app",
  messagingSenderId: "456365037308",
  appId: "1:456365037308:web:ac1bec2e54efeafb4b6979",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);

// Auth (future signup/login ke liye)
export const auth = getAuth(app);
