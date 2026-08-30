import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TiltCard from "@/components/TiltCard";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "About Us | ATTA Motors",
  description: "Learn about ATTA Motors, our leadership under CEO Muhammad Abdullah Chaudhry, and our commitment to luxury automotive excellence.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--bg-main)] min-h-screen text-[var(--text-primary)] transition-colors duration-300">
      <Navbar />

      <main className="pt-28 pb-20">
        {/* ── Hero Header ────────────────────────────────────────────────────── */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#f5c518]/15 blur-[140px] rounded-full pointer-events-none z-0" />
          
          <div className="container max-w-5xl mx-auto px-6 relative z-10 text-center">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f5c518]/15 border border-[#f5c518]/30 backdrop-blur-md mb-6 shadow-sm">
                <span className="text-[#f5c518] text-xs">🚗</span>
                <span className="text-xs font-bold text-[#f5c518] uppercase tracking-widest font-heading">
                  PREMIUM USED AUTOMOTIVE DEALERSHIP
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading mb-6 leading-tight">
                Redefining The Used Car Experience <br />
                <span className="bg-gradient-to-r from-[#ffe580] via-[#f5c518] to-[#c89a00] bg-clip-text text-transparent drop-shadow-sm">
                  With Precision & Trust.
                </span>
              </h1>
              <p className="text-[var(--text-secondary)] text-lg md:text-xl max-w-2xl mx-auto font-body leading-relaxed">
                Welcome to ATTA Motors — Kharian Cantt&apos;s premier dealership dedicated to handpicked certified luxury sedans, SUVs, and high-performance vehicles.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ── CEO Leadership Spotlight ─────────────────────────────────────── */}
        <section className="py-16 relative z-10">
          <div className="container max-w-5xl mx-auto px-6">
            <ScrollReveal>
              <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#f5c518] to-transparent pointer-events-none" />
                
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="w-40 h-40 md:w-52 md:h-52 rounded-2xl overflow-hidden relative shrink-0 border-2 border-[#f5c518]/40 shadow-xl bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] flex items-center justify-center">
                    <span className="text-5xl font-black font-heading text-[#f5c518]">MAC</span>
                  </div>

                  <div className="flex-1 text-left">
                    <span className="text-xs font-bold text-[#f5c518] uppercase tracking-widest block mb-2 font-heading">
                      Executive Leadership
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] font-heading mb-3">
                      Muhammad Abdullah Chaudhry
                    </h2>
                    <p className="text-sm font-semibold text-[#f5c518] mb-4">
                      Chief Executive Officer & Founder, ATTA Motors
                    </p>
                    <p className="text-[var(--text-secondary)] text-base font-body leading-relaxed mb-6">
                      &quot;Our mission at ATTA Motors is simple: complete transparency, uncompromising vehicle quality, and cutting-edge 24/7 AI-driven assistance for every valued customer.&quot;
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <a href="tel:03444446145" className="btn btn-primary text-sm font-bold">
                        📞 Direct Line: 03444446145
                      </a>
                      <Link href="/chat" className="btn btn-outline text-sm font-bold">
                        💬 Speak with AI Concierge
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Our Core Values ──────────────────────────────────────────────── */}
        <section className="py-16 relative z-10">
          <div className="container max-w-5xl mx-auto px-6">
            <ScrollReveal>
              <h2 className="text-3xl font-extrabold font-heading text-center mb-12 text-[var(--text-primary)]">
                Why Choose <span className="text-[#f5c518]">ATTA Motors</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <TiltCard>
                  <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl p-8 h-full shadow-lg backdrop-blur-md">
                    <div className="text-4xl mb-4">💎</div>
                    <h3 className="text-xl font-bold font-heading mb-3 text-[var(--text-primary)]">Handpicked Stock</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                      Every car in our lot undergoes rigorous 150-point mechanical inspection to ensure factory-level reliability.
                    </p>
                  </div>
                </TiltCard>

                <TiltCard>
                  <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl p-8 h-full shadow-lg backdrop-blur-md">
                    <div className="text-4xl mb-4">🤖</div>
                    <h3 className="text-xl font-bold font-heading mb-3 text-[var(--text-primary)]">24/7 AI Guidance</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                      Instant vehicle spec comparisons, live pricing, and seamless test-drive bookings available anytime day or night.
                    </p>
                  </div>
                </TiltCard>

                <TiltCard>
                  <div className="bg-[var(--card-bg)] border border-[var(--border)] rounded-2xl p-8 h-full shadow-lg backdrop-blur-md">
                    <div className="text-4xl mb-4">📜</div>
                    <h3 className="text-xl font-bold font-heading mb-3 text-[var(--text-primary)]">Verified Documents</h3>
                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                      Clear title deeds, auction grade verification, and hassle-free ownership transfer directly guaranteed.
                    </p>
                  </div>
                </TiltCard>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
