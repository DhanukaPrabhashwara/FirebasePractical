// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA0zwqYEsmyL_25-nsIijS_QKtCAD6GV5M",
  authDomain: "practicetask-7e877.firebaseapp.com",
  databaseURL:"https://practicetask-7e877-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "practicetask-7e877",
  storageBucket: "practicetask-7e877.firebasestorage.app",
  messagingSenderId: "39306792689",
  appId: "1:39306792689:web:5e2ef71a1c334122ea2350",
  measurementId: "G-ZQ6BXF92KG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);