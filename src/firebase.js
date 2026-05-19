import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDBlxSRSCSsM-AvgWsP-hBfzhBmDnPXj0w",
  authDomain: "jradi-jewelry.firebaseapp.com",
  projectId: "jradi-jewelry",
  storageBucket: "jradi-jewelry.firebasestorage.app",
  messagingSenderId: "450696585775",
  appId: "1:450696585775:web:a74207344166e05acb9cda",
  measurementId: "G-X2P0GD366T"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);