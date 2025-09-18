"use client"; 
// This tells Next.js that this file is a Client Component (it runs in the browser).
// Client components can use state, event handlers, and browser APIs.

// Importing React hooks and Firebase functions
import { useState } from "react"; 
// useState -> lets us create and update state (variables that change over time)

import { auth } from "../lib/firebase"; 
// 'auth' comes from our firebase.js file (used for authentication)

import {
  createUserWithEmailAndPassword, // Function to create a new account with email & password
  signInWithEmailAndPassword,    // Function to sign in an existing user
} from "firebase/auth";

import { useRouter } from "next/navigation"; 
// useRouter -> lets us navigate programmatically between pages

// Main component for the home page (login/signup form)
export default function Home() {
  // State variables
  const [isSignup, setIsSignup] = useState(false); 
  // isSignup -> true means "sign up form", false means "sign in form"

  const [email, setEmail] = useState(""); 
  // email -> stores the user's entered email

  const [password, setPassword] = useState(""); 
  // password -> stores the user's entered password

  const router = useRouter(); 
  // Used to navigate to different pages

  // Function that runs when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents page refresh when form is submitted
    try {
      if (isSignup) {
        // If the user is signing up (creating account)
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        // If the user is signing in (logging into existing account)
        await signInWithEmailAndPassword(auth, email, password);
      }
      // After successful login/signup, go to the "/posts" page
      router.push("/posts");
    } catch (err) {
      // If something goes wrong, show an alert with the error message
      alert(err.message);
    }
  };

  return (
    // Full-page background styling with gradient
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Container box for the form */}
      <div className="w-96 p-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl shadow-2xl">
        
        {/* Heading changes depending on sign in or sign up */}
        <h1 className="text-3xl font-bold text-white mb-6 text-center tracking-wide">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>

        {/* Form section */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email input field */}
          <input
            type="email"
            placeholder="Email"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={email} // Binds input value to email state
            onChange={(e) => setEmail(e.target.value)} // Updates email state when typing
            required // Makes the field mandatory
          />

          {/* Password input field */}
          <input
            type="password"
            placeholder="Password"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={password} // Binds input value to password state
            onChange={(e) => setPassword(e.target.value)} // Updates password state when typing
            required // Makes the field mandatory
          />

          {/* Submit button (changes text depending on login/signup mode) */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white py-4 rounded-2xl font-bold shadow-lg transition-transform transform hover:scale-105"
          >
            {isSignup ? "Sign Up" : "Sign In"}
          </button>
        </form>

        {/* Toggle between Sign Up and Sign In */}
        <p
          onClick={() => setIsSignup(!isSignup)} // Switches between login/signup mode
          className="mt-6 text-center text-sm text-pink-400 cursor-pointer hover:underline transition"
        >
          {isSignup
            ? "Already have an account? Sign in"
            : "New here? Create an account"}
        </p>
      </div>
    </div>
  );
}
