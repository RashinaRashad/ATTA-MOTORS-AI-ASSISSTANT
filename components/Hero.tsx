"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const img1WrapRef = useRef<HTMLDivElement>(null);
  const img2WrapRef = useRef<HTMLDivElement>(null);
  const img1Ref = useRef<HTMLImageElement>(null);
  const img2Ref = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── 1. Ken Burns Effect (scale 1 to 1.08 over 8 seconds) ──────────────
      gsap.to([img1Ref.current, img2Ref.current], {
        scale: 1.08,
        duration: 8,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      // ── 2. Fast & Dynamic Crossfade Timeline (switches every 4 seconds) ─
      const tl = gsap.timeline({ repeat: -1 });

      tl.to(img1WrapRef.current, { opacity: 1, duration: 0.1 })
        .to({}, { duration: 3 })
        .to(img1WrapRef.current, { opacity: 0, duration: 1, ease: "power2.inOut" })
        .to(img2WrapRef.current, { opacity: 1, duration: 1, ease: "power2.inOut" }, "<")
        .to({}, { duration: 3 })
        .to(img2WrapRef.current, { opacity: 0, duration: 1, ease: "power2.inOut" })
        .to(img1WrapRef.current, { opacity: 1, duration: 1, ease: "power2.inOut" }, "<");

      // ── 3. Fade-up reveal on mount for text & CTAs ───────────────────────
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 35 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.1 }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden bg-[#050505]"
      aria-label="Hero section"
    >
      {/* Background Image Layer 1: hero-front.jpg (Primary) */}
      <div
        ref={img1WrapRef}
        className="absolute inset-0 w-full h-full overflow-hidden opacity-100 z-0"
      >
        <Image
          ref={img1Ref}
          src="/images/hero/hero-front.jpg"
          alt="ATTA Motors Hero Front"
          fill
          priority
          className="object-cover object-center scale-100 brightness-110 contrast-105"
          sizes="100vw"
        />
      </div>

      {/* Background Image Layer 2: hero-side.jpg (Secondary) */}
      <div
        ref={img2WrapRef}
        className="absolute inset-0 w-full h-full overflow-hidden opacity-0 z-0"
      >
        <Image
          ref={img2Ref}
          src="/images/hero/hero-side.jpg"
          alt="ATTA Motors Hero Side"
          fill
          className="object-cover object-center scale-100 brightness-110 contrast-105"
          sizes="100vw"
        />
      </div>

      {/* Subtle bottom fade transition into page content (NO dark overlays covering the photo) */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-10 pointer-events-none" />

      {/* Hero Content Container with Glassmorphism text card for 100% photo visibility */}
      <div className="container relative z-20 flex flex-col items-start px-6">
        <div ref={contentRef} className="max-w-3xl mt-16 p-8 md:p-10 rounded-3xl bg-[#0a0a0a]/65 backdrop-blur-xl border border-[#f5c518]/20 shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_30px_rgba(245,197,24,0.15)]">
          {/* AI Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5c518]/15 border border-[#f5c518]/30 backdrop-blur-md mb-5 shadow-[0_0_15px_rgba(245,197,24,0.2)]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e] shadow-[0_0_10px_#22c55e] animate-pulse" />
            <span className="text-xs font-bold text-[#f5c518] tracking-wider uppercase font-heading">
              24/7 AI Automotive Concierge Online
            </span>
          </div>

          {/* Oversized Heading */}
          <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-[1.1] mb-6 drop-shadow-2xl">
            YOUR DREAM CAR,
            <br />
            <span className="bg-gradient-to-r from-[#ffe580] via-[#f5c518] to-[#c89a00] bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(245,197,24,0.4)]">
              ONE CONVERSATION AWAY.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-white/90 text-base sm:text-lg md:text-xl font-body leading-relaxed mb-8 max-w-xl">
            Talk to our intelligent AI advisor to browse premium inventory, compare detailed specifications, and connect with our sales team instantly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#inventory"
              className="btn btn-primary px-7 py-3.5 rounded-xl font-heading text-sm font-extrabold shadow-[0_10px_30px_rgba(245,197,24,0.4)] hover:-translate-y-1 transition-all border border-yellow-500/50 flex items-center gap-2"
              id="hero-inventory-btn"
            >
              Browse Inventory ↓
            </a>

            <Link
              href="/chat"
              className="btn btn-outline px-7 py-3.5 rounded-xl font-heading text-sm font-extrabold hover:-translate-y-1 transition-all bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 flex items-center gap-2"
              id="hero-chat-btn"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Chat with AI Assistant
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
