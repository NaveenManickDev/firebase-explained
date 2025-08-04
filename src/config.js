import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCXC2xdbjJerpfYtKe0SbUxXkc8IhoL2TI",
    authDomain: "learn-firebase-41bdf.firebaseapp.com",
    projectId: "learn-firebase-41bdf",
    storageBucket: "learn-firebase-41bdf.firebasestorage.app",
    messagingSenderId: "266836586662",
    appId: "1:266836586662:web:e244795263e411216dc467",
    measurementId: "G-PXT37KVC23"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


export default auth