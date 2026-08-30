"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;

    setStatus("loading");
    try {
      // Trigger lead via chat API
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Contact Form Submission from ${name || "Customer"}: ${message} (Email: ${email})`,
          sessionId: "contact-form-session",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setStatusMsg("Thank you! Your message has been sent directly to CEO Muhammad Abdullah Chaudhry & sales team.");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setStatusMsg("Failed to send message. Please call or WhatsApp us directly at 03444446145.");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Failed to send message. Please call or WhatsApp us directly at 03444446145.");
    }
  };

  return (
    <div className="bg-[var(--bg-main)] min-h-screen text-[var(--text-primary)] transition-colors duration-300">
      <Navbar />

      <main className="pt-28 pb-20">
        <section className="py-12 relative overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#f5c518]/15 blur-[140px] rounded-full pointer-events-none z-0" />

          <div className="container max-w-5xl mx-auto px-6 relative z-10">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="text-xs font-bold text-[#f5c518] uppercase tracking-widest block mb-2 font-heading">
                  GET IN TOUCH
                </span>
                <h1 className="text-4xl sm:text-5xl font-black font-heading mb-4 text-[var(--text-primary)]">
                  Contact ATTA Motors
                </h1>
                <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto font-body">
                  Have questions about a car, pricing, or test-drive booking? Reach out to us directly or talk to our 24/7 AI advisor.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                {/* Contact Information Card */}
                <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-3xl p-8 shadow-xl backdrop-blur-xl space-y-6">
                  <h2 className="text-2xl font-bold font-heading text-[var(--text-primary)] mb-4">
                    Dealership Headquarters
                  </h2>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-[var(--border)]">
                      <span className="text-xs text-[#f5c518] uppercase font-bold tracking-wider block mb-1">
                        Chief Executive Officer
                      </span>
                      <strong className="text-lg text-[var(--text-primary)] font-heading block">
                        Muhammad Abdullah Chaudhry
                      </strong>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-[var(--border)]">
                      <span className="text-xs text-[#f5c518] uppercase font-bold tracking-wider block mb-1">
                        Phone & WhatsApp
                      </span>
                      <a href="tel:03444446145" className="text-lg font-bold text-[#f5c518] hover:underline block">
                        📞 03444446145
                      </a>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-[var(--border)]">
                      <span className="text-xs text-[#f5c518] uppercase font-bold tracking-wider block mb-1">
                        Showroom Address
                      </span>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        📍 Opposite to Convey MP Check Post, Kharian Cantt, Punjab, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link href="/chat" className="btn btn-primary w-full py-4 text-center font-bold text-base shadow-lg">
                      💬 Open 24/7 AI Chat Assistant →
                    </Link>
                  </div>
                </div>

                {/* Direct Contact Form */}
                <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-3xl p-8 shadow-xl backdrop-blur-xl">
                  <h2 className="text-2xl font-bold font-heading text-[var(--text-primary)] mb-6">
                    Send Us a Message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[var(--text-secondary)] mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter Your Full Name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-[var(--border)] text-[var(--text-primary)] outline-none focus:border-[#f5c518] transition-all font-body text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[var(--text-secondary)] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="user@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-[var(--border)] text-[var(--text-primary)] outline-none focus:border-[#f5c518] transition-all font-body text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-[var(--text-secondary)] mb-2">
                        Message / Vehicle Inquiry *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="I'm interested in buying a car..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-[var(--border)] text-[var(--text-primary)] outline-none focus:border-[#f5c518] transition-all font-body text-sm resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn btn-primary w-full py-4 text-base font-bold shadow-lg disabled:opacity-50"
                    >
                      {status === "loading" ? "Sending..." : "Submit Message →"}
                    </button>

                    {statusMsg && (
                      <div className={`p-4 rounded-xl text-sm font-medium ${status === "success" ? "bg-green-500/10 text-green-400 border border-green-500/30" : "bg-red-500/10 text-red-400 border border-red-500/30"}`}>
                        {statusMsg}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
