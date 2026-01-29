// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDGBU4dH1haKUzFoH80mh9bhIHq1UG1m98",
  authDomain: "online-job-portal-2d3a0.firebaseapp.com",
  projectId: "online-job-portal-2d3a0",
  storageBucket: "online-job-portal-2d3a0.firebasestorage.app",
  messagingSenderId: "582250202231",
  appId: "1:582250202231:web:bc6d7dfb6d602f67dc7272",
  measurementId: "G-2V6E4RKD42",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };
