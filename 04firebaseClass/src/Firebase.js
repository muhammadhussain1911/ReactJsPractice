// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAtPe2_BX0T3YzCcpV9-4G15JSgNL6-hVY",
  authDomain: "fir-class-a2125.firebaseapp.com",
  databaseURL: "https://fir-class-a2125-default-rtdb.firebaseio.com",
  projectId: "fir-class-a2125",
  storageBucket: "fir-class-a2125.firebasestorage.app",
  messagingSenderId: "427861489867",
  appId: "1:427861489867:web:b15d383898ed29fb81c34e",
  measurementId: "G-1SM4W0M1CP",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);