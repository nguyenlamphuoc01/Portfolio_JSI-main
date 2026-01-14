// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBLwDHdFoUIcxDIff64Z24AAAPRyosbVvY",
  authDomain: "checkpoint2-jsi.firebaseapp.com",
  projectId: "checkpoint2-jsi",
  storageBucket: "checkpoint2-jsi.firebasestorage.app",
  messagingSenderId: "470323958172",
  appId: "1:470323958172:web:16dfd980aee19a427bf859",
  measurementId: "G-JVP51SD7Y0",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth();
