import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBKL1vxUjHWKv4BXOhKpzgV7rR7e5iYaZs",
  authDomain: "expenses-on-track.firebaseapp.com",
  projectId: "expenses-on-track",
  storageBucket: "expenses-on-track.firebasestorage.app",
  messagingSenderId: "474137010598",
  appId: "1:474137010598:web:62f8ef0122dd007cfbaf67",
  measurementId: "G-JEN3BWRHQP"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;