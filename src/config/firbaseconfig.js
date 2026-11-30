

import { initializeApp } from "firebase/app";
import { getAuth,
   createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
     onAuthStateChanged,
     signOut,
      // sendPasswordResetEmail,
      sendEmailVerification ,
      } from "firebase/auth";
// import { getFirestore, collection, addDoc,onSnapshot  } from "firebase/firestore";
import {
    getFirestore,
    collection,
    addDoc,
    onSnapshot,
    deleteDoc,
    doc,
    getDocs,
    updateDoc,
      writeBatch,
} from "firebase/firestore"


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDA0FqeLDK_wUD-vylGeIIWVziwkPY2ywo",
  authDomain: "upskillinstitute-2b623.firebaseapp.com",
  projectId: "upskillinstitute-2b623",
  storageBucket: "upskillinstitute-2b623.firebasestorage.app",
  messagingSenderId: "750273832719",
  appId: "1:750273832719:web:dd43086786b3de27c0407a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
export {
  app,
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signOut,
   db,
  collection,
  addDoc,
  onSnapshot,
   deleteDoc,
    doc,
    getDocs,
    updateDoc,  writeBatch,
}