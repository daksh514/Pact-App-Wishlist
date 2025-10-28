"use client";
// File: App.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Flame, BookOpen, Mail } from "lucide-react";

export default function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setEmail("");
      } else {
        alert(data.error || "Something went wrong.");
      }
    } catch (err) {
      console.error(err);
      alert("Unable to subscribe at the moment.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-amber-50 via-orange-50 to-amber-100 text-stone-800 flex flex-col items-center px-6 font-sans">
      {/* Header */}
      <header className="w-full max-w-4xl text-center py-14">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-orange-600"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Make a Pact, Break Free.
        </motion.h1>
        <motion.p
          className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Join the early waitlist for <strong>Pact</strong> — a compassionate
          journey to break free from harmful habits through connection,
          challenges, and reflection.
        </motion.p>

        {/* Email Input */}
        <motion.form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {!submitted ? (
            <>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                required
                className="px-5 py-3 rounded-xl bg-white border border-amber-300 focus:border-orange-500 focus:outline-none w-full sm:w-80"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-linear-to-r from-orange-500 to-amber-400 text-white font-semibold hover:brightness-105 transition-all"
              >
                Join Waitlist
              </button>
            </>
          ) : (
            <p className="text-green-600 flex items-center justify-center gap-2 font-medium">
              <Mail className="w-5 h-5" /> You’ll receive updates soon!
            </p>
          )}
        </motion.form>
      </header>

      {/* Features Section */}
      <section className="w-full max-w-5xl py-10 grid md:grid-cols-2 gap-8">
        {[
          {
            icon: <Users className="w-8 h-8 text-orange-500" />,
            title: "Challenges with Friends & Community",
            desc: "You’re not alone. Join a global brotherhood or invite your closest friend to grow together. Compete, encourage, and heal side by side.",
          },
          {
            icon: <Flame className="w-8 h-8 text-red-500" />,
            title: "Handle Urges with Awareness",
            desc: "When the urge hits, pause. Breathe. Talk with the built-in AI listener or follow guided deep-breath sessions to regain control.",
          },
          {
            icon: <BookOpen className="w-8 h-8 text-amber-600" />,
            title: "Reflect & Journal",
            desc: "Your daily journal becomes your mirror. Track emotions, urges, wins, and insights. Watch yourself transform day by day.",
          },
          {
            icon: <Heart className="w-8 h-8 text-pink-600" />,
            title: "Celebrate Progress Together",
            desc: "Celebrate milestones like “We made it to 30 days!” and share your victories with the people who truly understand your journey.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl border border-amber-200 shadow-sm hover:shadow-lg transition-all"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3 mb-3">
              {f.icon}
              <h3 className="text-xl font-semibold text-stone-800">
                {f.title}
              </h3>
            </div>
            <p className="text-stone-600 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Journal Section */}
      <motion.section
        className="w-full max-w-4xl text-center py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
          This isn’t an app. It’s your recovery companion.
        </h2>
        <p className="text-stone-600 max-w-2xl mx-auto leading-relaxed">
          Reboot helps you understand yourself, build meaningful discipline, and
          rediscover peace. Every streak, every reflection, every breath counts.
        </p>
      </motion.section>

      {/* Footer */}
      <footer className="py-10 text-center text-stone-500 border-t border-amber-200 w-full mt-10">
        <p>
          © {new Date().getFullYear()} Reboot — For those choosing strength,
          self-respect, and growth.
        </p>
      </footer>
    </div>
  );
}
