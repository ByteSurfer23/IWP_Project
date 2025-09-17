"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import { collection, onSnapshot, query } from "firebase/firestore";

export default function AllPosts() {
  const [posts, setPosts] = useState([]);
  const [filters, setFilters] = useState({
    to: "",
    date: "",
    time: "",
  });

  // Fetch all posts
  useEffect(() => {
    const q = query(collection(db, "posts")); // all posts
    const unsub = onSnapshot(q, (snap) => {
      setPosts(
        snap.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => b.createdAt?.toDate() - a.createdAt?.toDate())
      );
    });
    return () => unsub();
  }, []);

  // Apply filters safely
  const filteredPosts = posts.filter((p) => {
    const matchTo = filters.to
      ? p.to?.toLowerCase().includes(filters.to.toLowerCase())
      : true;
    const matchDate = filters.date ? p.date === filters.date : true;
    const matchTime = filters.time ? p.time === filters.time : true;
    return matchTo && matchDate && matchTime;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl backdrop-blur-md bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
        <h1 className="text-3xl font-bold mb-6 text-center text-white">All Rides</h1>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            placeholder="Filter by To"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={filters.to}
            onChange={(e) => setFilters({ ...filters, to: e.target.value })}
          />
          <input
            type="date"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={filters.date}
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          />
          <input
            type="time"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={filters.time}
            onChange={(e) => setFilters({ ...filters, time: e.target.value })}
          />
        </div>

        {/* Posts List */}
        <ul className="space-y-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((p) => (
              <li
                key={p.id}
                className="p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 transition transform hover:-translate-y-1 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div>
                  <p className="text-lg md:text-xl font-bold text-white">
                    {p.from || "Unknown"} → {p.to || "Unknown"}
                  </p>
                  <p className="text-sm text-pink-400 mt-1">
                    {p.date || "--"} | {p.time || "--"} | {p.phone || "--"} |{" "}
                    {p.email || "--"}
                  </p>
                  {p.info && <p className="text-white/80 mt-2">{p.info}</p>}
                </div>
              </li>
            ))
          ) : (
            <p className="text-white text-center mt-6">No rides found for the selected filters.</p>
          )}
        </ul>
      </div>
    </div>
  );
}
