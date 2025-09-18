// lib/firebase.js

// Importing the functions we need from the Firebase SDKs
import { initializeApp, getApps, getApp } from "firebase/app"; 
// initializeApp -> used to start/connect our app with Firebase
// getApps -> checks if there are any Firebase apps already initialized
// getApp -> gets the already initialized Firebase app

import { getAuth } from "firebase/auth"; 
// getAuth -> helps us use Firebase Authentication (login/signup, etc.)

import { getFirestore } from "firebase/firestore"; 
// getFirestore -> allows us to use Firebase Firestore (the database service)

// Firebase configuration object
// These values come from Firebase project settings
// We are using environment variables (process.env...) so that
// sensitive info (like API keys) are not directly exposed in the code.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,            // Firebase API Key
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,    // Domain for authentication
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,      // Project ID
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, // For storing files/images
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID, // For notifications
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,              // Unique app identifier
};

// Initializing Firebase app
// - If no app is already running, initialize one with firebaseConfig
// - If an app is already running, just use that app (to prevent duplicate apps)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Exporting Firebase services so we can use them in other parts of the app

// 'auth' will allow us to use Firebase Authentication in our app
export const auth = getAuth(app);

// 'db' will allow us to interact with Firestore database
export const db = getFirestore(app);
