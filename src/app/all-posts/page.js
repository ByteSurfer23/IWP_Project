"use client"; 
// This tells Next.js that this file is a Client Component (runs in the browser).

import { useEffect, useState } from "react"; // React hooks for state and side effects
import { db } from "../../lib/firebase"; // Import our Firestore database instance
import { collection, onSnapshot, query } from "firebase/firestore"; 
// Firestore methods:
// - collection: points to a collection in the DB
// - onSnapshot: listens for real-time updates
// - query: builds queries to fetch data

// Main component
export default function AllPosts() {
  // State to store all posts from the DB
  const [posts, setPosts] = useState([]);
  
  // State to store filters (to, date, time)
  const [filters, setFilters] = useState({
    to: "",
    date: "",
    time: "",
  });

  // useEffect to fetch posts when component loads
  useEffect(() => {
    // Create a query to get all documents from "posts" collection
    const q = query(collection(db, "posts")); 
    
    // onSnapshot = real-time listener. Runs every time data changes.
    const unsub = onSnapshot(q, (snap) => {
      setPosts(
        snap.docs
          // Map through all documents in snapshot and return their data + ID
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          // Sort posts so latest ones (by createdAt) come first
          .sort((a, b) => b.createdAt?.toDate() - a.createdAt?.toDate())
      );
    });

    // Cleanup function: unsubscribes from real-time updates when component unmounts
    return () => unsub();
  }, []); // Empty array = run only once when component loads

  // Apply filters to posts
  const filteredPosts = posts.filter((p) => {
    // "To" filter → case insensitive match
    const matchTo = filters.to
      ? p.to?.toLowerCase().includes(filters.to.toLowerCase())
      : true;

    // "Date" filter → exact match
    const matchDate = filters.date ? p.date === filters.date : true;

    // "Time" filter → exact match
    const matchTime = filters.time ? p.time === filters.time : true;

    // Return only posts that match all filters
    return matchTo && matchDate && matchTime;
  });

  // UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl backdrop-blur-md bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
        {/* Page heading */}
        <h1 className="text-3xl font-bold mb-6 text-center text-white">
          All Rides
        </h1>

        {/* Filter inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Filter by 'To' */}
          <input
            type="text"
            placeholder="Filter by To"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={filters.to}
            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
          />

          {/* Filter by Date */}
          <input
            type="date"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={filters.date}
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          />

          {/* Filter by Time */}
          <input
            type="time"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={filters.time}
            onChange={(e) => setFilters({ ...filters, time: e.target.value })}
          />
        </div>

        {/* List of posts */}
        <ul className="space-y-6">
          {filteredPosts.length > 0 ? (
            // Show posts if available
            filteredPosts.map((p) => (
              <li
                key={p.id}
                className="p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 transition transform hover:-translate-y-1 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div>
                  {/* From → To */}
                  <p className="text-lg md:text-xl font-bold text-white">
                    {p.from || "Unknown"} → {p.to || "Unknown"}
                  </p>
                  
                  {/* Ride details */}
                  <p className="text-sm text-pink-400 mt-1">
                    {p.date || "--"} | {p.time || "--"} | {p.phone || "--"} |{" "}
                    {p.email || "--"}
                  </p>

                  {/* Extra info if available */}
                  {p.info && <p className="text-white/80 mt-2">{p.info}</p>}
                </div>
              </li>
            ))
          ) : (
            // If no rides found after filtering
            <p className="text-white text-center mt-6">
              No rides found for the selected filters.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}
