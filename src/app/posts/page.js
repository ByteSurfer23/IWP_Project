"use client";

import { useState, useEffect } from "react";
import { auth, db } from "../../lib/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
  updateDoc,
} from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function Posts() {
  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    phone: "",
    info: "",
  });
  const [posts, setPosts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [user, setUser] = useState(null);

  // Auth listener
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      if (u) setUser(u);
    });
    return unsubscribe;
  }, []);

  // Fetch user posts
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "posts"), where("uid", "==", user.uid));
    const unsub = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  // Submit new post / update existing
  const handleSubmit = async () => {
    if (!form.from || !form.to || !user) return;

    const data = {
      ...form,
      uid: user.uid,
      email: user.email,
      createdAt: new Date(),
    };

    if (editingId) {
      await updateDoc(doc(db, "posts", editingId), data);
      setEditingId(null);
    } else {
      await addDoc(collection(db, "posts"), data);
    }

    setForm({
      from: "",
      to: "",
      date: "",
      time: "",
      phone: "",
      info: "",
    });
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id));
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      from: p.from || "",
      to: p.to || "",
      date: p.date || "",
      time: p.time || "",
      phone: p.phone || "",
      info: p.info || "",
    });
  };

  if (!user) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-6 flex justify-center items-start">
      <div className="w-full max-w-4xl backdrop-blur-md bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">My Rides</h1>
          <button
            onClick={() =>
              signOut(auth).then(() => (window.location.href = "/"))
            }
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-semibold shadow-md transition transform hover:scale-105"
          >
            Logout
          </button>
        </div>

        {/* Ride Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="From"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-400 transition"
            value={form.from}
            onChange={(e) => setForm({ ...form, from: e.target.value })}
          />
          <input
            type="text"
            placeholder="To"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={form.to}
            onChange={(e) => setForm({ ...form, to: e.target.value })}
          />
          <input
            type="date"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            type="time"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone"
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={user.email}
            disabled
            className="p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70"
          />
          <textarea
            placeholder="Additional info"
            className="col-span-2 p-4 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            value={form.info}
            onChange={(e) => setForm({ ...form, info: e.target.value })}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white py-4 rounded-2xl font-bold shadow-lg transition-transform transform hover:scale-105 mb-6"
        >
          {editingId ? "Update Ride" : "Post Ride"}
        </button>

        {/* Posts List */}
        <ul className="space-y-6 mt-8">
          {posts.map((p) => (
            <li
              key={p.id}
              className="p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 transition transform hover:-translate-y-1 shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div>
                <p className="text-lg md:text-xl font-bold text-white">
                  {p.from} → {p.to}
                </p>
                <p className="text-sm text-pink-400 mt-1">
                  {p.date} | {p.time} | {p.phone} | {p.email}
                </p>
                {p.info && <p className="text-white/80 mt-2">{p.info}</p>}
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <button
                  onClick={() => handleEdit(p)}
                  className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-semibold shadow-md hover:scale-105 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold shadow-md hover:scale-105 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
