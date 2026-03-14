import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyArxf9xv8_FA23qojsMnyj1tRZ-GgF7PpM",
  authDomain: "fullstack-tracker-expense.firebaseapp.com",
  projectId: "fullstack-tracker-expense",
  storageBucket: "fullstack-tracker-expense.firebasestorage.app",
  messagingSenderId: "225587944214",
  appId: "1:225587944214:web:f364e9cc6c8041b3dfce37",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
