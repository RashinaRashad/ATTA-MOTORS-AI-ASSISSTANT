"use client";

import { useState } from "react";

interface UserLeadModalProps {
  isOpen: boolean;
  initialName?: string;
  initialEmail?: string;
  onComplete: (name: string, email: string) => void;
}

export default function UserLeadModal({ isOpen, initialName = "", initialEmail = "", onComplete }: UserLeadModalProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please enter both your name and email address.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      // Store locally
      localStorage.setItem("atta_user_name", name.trim());
      localStorage.setItem("atta_user_email", email.trim());

      // Notify dealership / Supabase via API
      await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `👋 New Live Visitor Joined Chat: ${name.trim()} (${email.trim()})`,
          sessionId: localStorage.getItem("atta_session_id") || "guest-session",
        }),
      }).catch(() => null);

      onComplete(name.trim(), email.trim());
    } catch {
      onComplete(name.trim(), email.trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-[var(--card-bg)] border border-[#f5c518]/40 rounded-3xl p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9),_0_0_40px_rgba(245,197,24,0.2)] relative overflow-hidden text-[var(--text-primary)]">
        {/* Top Gold Light Beam */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#f5c518] to-transparent" />

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5c518]/15 border border-[#f5c518]/30 mb-3">
            <span className="text-[#f5c518] text-xs">✨</span>
            <span className="text-xs font-bold text-[#f5c518] uppercase tracking-wider font-heading">
              ATTA MOTORS CONCIERGE
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black font-heading leading-tight mb-2">
            Welcome to <span className="text-[#f5c518]">ATTA Motors AI</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
            Please enter your name & email to start your 24/7 AI consultation session. No login or password required!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-secondary)] mb-1.5 font-heading">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chaudhry Ali"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-[var(--border)] text-[var(--text-primary)] text-sm outline-none focus:border-[#f5c518] transition-all font-body"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-secondary)] mb-1.5 font-heading">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-[var(--border)] text-[var(--text-primary)] text-sm outline-none focus:border-[#f5c518] transition-all font-body"
            />
          </div>

          {error && <p className="text-red-400 text-xs font-medium text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-heading text-base font-extrabold text-black bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] shadow-[0_4px_20px_rgba(245,197,24,0.4)] hover:translate-y-[-1px] active:translate-y-[1px] transition-all cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? "Starting AI Concierge..." : "Start AI Conversation →"}
          </button>
        </form>

        <p className="text-[0.7rem] text-[var(--text-muted)] text-center mt-4">
          🔒 Your contact details are stored securely for dealership concierge follow-up.
        </p>
      </div>
    </div>
  );
}
