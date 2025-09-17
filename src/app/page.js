"use client";

import { useState } from "react";
import { auth } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push("/posts");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="w-96 p-8 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-6 text-center tracking-wide">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white py-4 rounded-2xl font-bold shadow-lg transition-transform transform hover:scale-105"
          >
            {isSignup ? "Sign Up" : "Sign In"}
          </button>
        </form>
        <p
          onClick={() => setIsSignup(!isSignup)}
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
