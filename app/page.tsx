import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroGallery from "@/components/HeroGallery";
import TiltCard from "@/components/TiltCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import styles from "./page.module.css";

// Fetch inventory server-side for the showcase section
async function getCars() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/api/cars`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.cars ?? [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const cars = await getCars();
  const showcaseCars = cars.slice(0, 6);

  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden" aria-label="Hero section">
          {/* Animated Background Gallery */}
          <HeroGallery />

          <div className="container relative z-20 flex flex-col items-start px-6">
            {/* Left side: headline + CTA */}
            <div className="max-w-2xl mt-20">
              <ScrollReveal delay={0}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-4 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                  <span className="text-xs font-semibold text-white/80 tracking-wide uppercase">AI Advisor Online</span>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h1 className={`${styles.heroHeading} mb-4 drop-shadow-2xl`}>
                  Experience Your
                  <br />
                  <span className={styles.yellowText}>Dream Car.</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p className={`${styles.heroSubtext} mb-8 text-white/80 drop-shadow-lg text-lg`}>
                  Talk to our AI assistant to browse premium inventory, compare high-end models, and connect with our team — instantly.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <div className="flex gap-4">
                  <Link href="/chat" className="btn btn-primary shadow-[0_10px_30px_rgba(245,197,24,0.4)] hover:-translate-y-1 transition-transform border border-yellow-500/50" id="hero-chat-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-2 inline"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    Start Chatting
                  </Link>
                  <Link href="#inventory" className="btn btn-outline hover:-translate-y-1 transition-transform bg-white/5 backdrop-blur-md text-white border-white/20 hover:bg-white/10" id="hero-inventory-btn">
                    Browse Inventory
                  </Link>
                </div>
              </ScrollReveal>

              {/* Stats strip */}
              <ScrollReveal delay={0.4}>
                <div className={`${styles.stats} mt-12 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl inline-flex gap-8`}>
                  <div className={styles.stat}>
                    <span className={`${styles.statNum} text-white drop-shadow-md`}>50+</span>
                    <span className={`${styles.statLabel} text-white/70`}>Cars Available</span>
                  </div>
                  <div className="w-[1px] bg-white/20" aria-hidden="true" />
                  <div className={styles.stat}>
                    <span className={`${styles.statNum} text-white drop-shadow-md`}>24/7</span>
                    <span className={`${styles.statLabel} text-white/70`}>AI Assistant</span>
                  </div>
                  <div className="w-[1px] bg-white/20" aria-hidden="true" />
                  <div className={styles.stat}>
                    <span className={`${styles.statNum} text-white drop-shadow-md`}>5★</span>
                    <span className={`${styles.statLabel} text-white/70`}>Customer Rating</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── Storytelling Features Strip ────────────────────────────────────────────────── */}
        <section className="py-32 relative z-10 overflow-hidden" aria-label="Key features">
          <div className="container max-w-5xl mx-auto px-6">
            
            {/* Feature 1: Browse Inventory (Left Text, Right 3D Image) */}
            <ScrollReveal>
              <div className="flex flex-col md:flex-row items-center gap-12 mb-32">
                <div className="flex-1 order-2 md:order-1">
                  <h3 className="text-white font-heading font-black text-4xl md:text-5xl mb-4 leading-tight">
                    Browse with <br /><span className={styles.yellowText}>Precision.</span>
                  </h3>
                  <p className="text-white/70 text-lg leading-relaxed max-w-md">
                    Ask about any car — make, model, year, or budget. Our 3D showroom and advanced AI match you with exactly what we have in real-time.
                  </p>
                </div>
                <div className="flex-1 order-1 md:order-2 flex justify-center">
                  <TiltCard className="w-full max-w-lg aspect-video relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-white/5 blur-sm z-0" />
                    <Image 
                      src="https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=800&q=80" 
                      alt="Premium Dashboard UI" 
                      fill 
                      className="object-cover relative z-10 transition-transform duration-700 hover:scale-105"
                    />
                  </TiltCard>
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 2: AI Help (Left 3D Image, Right Text) */}
            <ScrollReveal>
              <div className="flex flex-col md:flex-row items-center gap-12 mb-32">
                <div className="flex-1 flex justify-center">
                  <TiltCard className="w-full max-w-lg aspect-video relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-[#f5c518]/10 blur-sm z-0" />
                    <Image 
                      src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80" 
                      alt="Luxury Car Tech" 
                      fill 
                      className="object-cover relative z-10 transition-transform duration-700 hover:scale-105"
                    />
                  </TiltCard>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-heading font-black text-4xl md:text-5xl mb-4 leading-tight">
                    Your Personal <br /><span className={styles.yellowText}>AI Advisor.</span>
                  </h3>
                  <p className="text-white/70 text-lg leading-relaxed max-w-md">
                    Our assistant knows every mechanical detail, history report, and performance spec of every car on our lot. Get complex answers instantly.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 3: Instant Callbacks (Left Text, Right 3D Image) */}
            <ScrollReveal>
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 order-2 md:order-1">
                  <h3 className="text-white font-heading font-black text-4xl md:text-5xl mb-4 leading-tight">
                    Instant <br /><span className={styles.yellowText}>Callbacks.</span>
                  </h3>
                  <p className="text-white/70 text-lg leading-relaxed max-w-md">
                    Ready to take the wheel? Leave your contact details securely in the chat and our top sales executives will call you within the hour to finalize.
                  </p>
                </div>
                <div className="flex-1 order-1 md:order-2 flex justify-center">
                  <TiltCard className="w-full max-w-lg aspect-video relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-blue-500/10 blur-sm z-0" />
                    <Image 
                      src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80" 
                      alt="Luxury Automotive Lifestyle" 
                      fill 
                      className="object-cover relative z-10 transition-transform duration-700 hover:scale-105"
                    />
                  </TiltCard>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </section>

        {/* ── Inventory Showcase ────────────────────────────────────────────── */}
        <section className={styles.inventory} id="inventory" aria-label="Featured inventory">
          <div className="container relative z-10">
            <ScrollReveal>
              <p className="section-label">Premium Stock</p>
              <h2 className={styles.sectionHeading}>Featured Vehicles</h2>
              <p className={styles.sectionSubtext}>
                A snapshot of what&apos;s available. Chat with our AI for the full inventory and personalized recommendations.
              </p>
            </ScrollReveal>

            {showcaseCars.length > 0 ? (
              <div className={styles.carGrid}>
                {showcaseCars.map((car: any, i: number) => (
                  <ScrollReveal key={car.id} delay={0.1 * i}>
                    <TiltCard>
                      <article className={`${styles.carCard} ${styles.glassCard} group`} style={{ overflow: "hidden", transformStyle: "preserve-3d" }}>
                        <div className={styles.carImageWrap} style={{ transform: "translateZ(10px)" }}>
                          <Image
                            src={car.imageUrls?.[0] ?? "/placeholder-car.jpg"}
                            alt={`${car.year} ${car.make} ${car.model}`}
                            fill
                            className={`${styles.carImage} group-hover:scale-110 transition-transform duration-700 ease-out`}
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                          <span className={`status-badge status-${car.status} ${styles.carBadge} backdrop-blur-md shadow-[0_0_10px_rgba(0,0,0,0.5)]`}>
                            {car.status}
                          </span>
                        </div>
                        <div className={styles.carInfo} style={{ transform: "translateZ(30px)" }}>
                          <h3 className={styles.carName}>{car.year} {car.make} {car.model}</h3>
                          <p className={styles.carDesc}>{car.description.slice(0, 100)}...</p>
                          <div className={styles.carFooter} style={{ transform: "translateZ(40px)" }}>
                            <span className={styles.carPrice}>
                              PKR {Number(car.price).toLocaleString()}
                            </span>
                            <Link href={`/chat?q=Tell me about the ${car.year} ${car.make} ${car.model}`} className="btn btn-primary" style={{ fontSize: "0.8rem", padding: "9px 16px" }}>
                              Ask AI
                            </Link>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className={styles.emptyInventory}>
                <p>Inventory loading...</p>
                <Link href="/chat" className="btn btn-primary">Chat to See All Cars</Link>
              </div>
            )}

            <ScrollReveal delay={0.2}>
              <div className={styles.inventoryCta}>
                <Link href="/chat" className="btn btn-outline bg-white/5 backdrop-blur-md text-white hover:bg-white/10" id="see-all-btn">
                  See All Cars via AI Chat →
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── Dealership & Contact Info ─────────────────────────────────────── */}
        <section className="py-16 relative z-10" aria-label="Dealership Info">
          <div className="container max-w-4xl mx-auto px-6">
            <ScrollReveal>
              <div className="bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#181818] border border-[#f5c518]/20 rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.6),_inset_0_1px_0_rgba(255,255,255,0.05)] text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-[#f5c518] to-transparent" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#f5c518] mb-2 block">Dealership Headquarters</span>
                <h2 className="text-3xl font-extrabold text-white font-heading mb-6">Visit ATTA Motors</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <span className="text-xs text-[#aaa] uppercase tracking-wider block mb-1">Chief Executive Officer</span>
                    <strong className="text-white text-base block font-heading">Muhammad Abdullah Chaudhry</strong>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <span className="text-xs text-[#aaa] uppercase tracking-wider block mb-1">Phone / WhatsApp</span>
                    <a href="tel:03444446145" className="text-[#f5c518] font-bold text-base block hover:underline">03444446145</a>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <span className="text-xs text-[#aaa] uppercase tracking-wider block mb-1">Showroom Address</span>
                    <span className="text-white/90 text-sm block leading-snug">Oppst. to Convey MP Check Post, Kharian Cantt</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── CTA Banner ────────────────────────────────────────────────────── */}
        <section className={`${styles.ctaBanner} pb-20`} aria-label="Call to action">
          <div className="container relative z-10">
            <ScrollReveal>
              <TiltCard className="max-w-4xl mx-auto">
                <div className={`${styles.ctaInner} ${styles.glassCard}`} style={{ transformStyle: "preserve-3d" }}>
                  <div style={{ transform: "translateZ(30px)" }}>
                    <h2 className="text-3xl font-bold text-white mb-2 font-heading">Ready to find your perfect car?</h2>
                    <p className="text-white/70">Our AI assistant is available 24/7 — no appointment needed.</p>
                  </div>
                  <Link href="/chat" className="btn btn-primary shadow-[0_0_20px_rgba(245,197,24,0.3)] mt-4 md:mt-0" id="cta-banner-btn" style={{ transform: "translateZ(40px)" }}>
                    Chat Now — It&apos;s Free
                  </Link>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
