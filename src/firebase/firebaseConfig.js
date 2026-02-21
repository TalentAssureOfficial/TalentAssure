// src/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔐 Tumhara Firebase config (ye bilkul sahi hai)
const firebaseConfig = {
  apiKey: "AIzaSyDp5W7vN1xAAQcSl8QU4X7dX2GgkItpne8",
  authDomain: "talentassure.firebaseapp.com",
  projectId: "talentassure",
  storageBucket: "talentassure.firebasestorage.app",
  messagingSenderId: "456365037308",
  appId: "1:456365037308:web:ac1bec2e54efeafb4b6979",
};

// 🔥 Firebase init
const app = initializeApp(firebaseConfig);

// 🔑 AUTH EXPORT (MOST IMPORTANT LINE)
export const db = getFirestore(app);
export const auth = getAuth(app);

// optional (future use)
export default app;
