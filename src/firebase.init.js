// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4M1eEW2yqanSLO-uBd7eHJVJyojlMtEE",
  authDomain: "gardening-tips-42cfd.firebaseapp.com",
  projectId: "gardening-tips-42cfd",
  storageBucket: "gardening-tips-42cfd.firebasestorage.app",
  messagingSenderId: "351900630799",
  appId: "1:351900630799:web:f5eb4b81f069c3010a887a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;