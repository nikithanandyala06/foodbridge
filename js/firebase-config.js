// =============================================
// FOODBRIDGE - Firebase Configuration
// =============================================
// SETUP INSTRUCTIONS:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project named "FoodBridge"
// 3. Enable Authentication → Email/Password
// 4. Enable Realtime Database (start in test mode)
// 5. Go to Project Settings → Your Apps → Add Web App
// 6. Copy your config values below
// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAped1KsJN0mW8f1CmK9MoTiPTZMRC6wO4",
  authDomain: "foodbridge-a021b.firebaseapp.com",
  databaseURL: "https://foodbridge-a021b-default-rtdb.firebaseio.com",
  projectId: "foodbridge-a021b",
  storageBucket: "foodbridge-a021b.firebasestorage.app",
  messagingSenderId: "224199819921",
  appId: "1:224199819921:web:0be6b7182ea3af56237530"
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();
