import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDZsieae2hQEKCHH0aBZ65yHD4Ebeijf-g",
  authDomain: "erp-management-db596.firebaseapp.com",
  projectId: "erp-management-db596",
  storageBucket: "erp-management-db596.firebasestorage.app",
  messagingSenderId: "474549935862",
  appId: "1:474549935862:web:e660c207bc224ddc42d6d7",
  measurementId: "G-KCL0ERD6T5"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth };
