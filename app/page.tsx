import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import TiltCard from "@/components/TiltCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import styles from "./page.module.css";

import { db } from "@/lib/db";

// Fallback cars in case DB is connecting
const FALLBACK_CARS = [
  {
    id: "fallback-1",
    make: "Toyota",
    model: "Corolla Altis Grande 1.8",
    year: 2022,
    price: 6850000,
    status: "available",
    description: "Mint condition Toyota Corolla Altis Grande 1.8 CVT. Sunroof, leather interior, top-of-the-line specifications.",
    imageUrls: ["https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "fallback-2",
    make: "Honda",
    model: "Civic RS Turbo",
    year: 2021,
    price: 7400000,
    status: "available",
    description: "Spotless Honda Civic RS 1.5 Turbo. Bumper to bumper original, total genuine paint, low mileage.",
    imageUrls: ["https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "fallback-3",
    make: "Toyota",
    model: "Fortuner Sigma 4",
    year: 2020,
    price: 14500000,
    status: "available",
    description: "Rugged Toyota Fortuner Sigma 4 2.8 Diesel. 4x4 drive, 7-seater luxury SUV, complete maintenance record.",
    imageUrls: ["https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "fallback-4",
    make: "Hyundai",
    model: "Tucson AWD",
    year: 2022,
    price: 8200000,
    status: "available",
    description: "Executive Hyundai Tucson Ultimate AWD. Panoramic sunroof, wireless charger, immaculate condition.",
    imageUrls: ["https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "fallback-5",
    make: "KIA",
    model: "Sportage FWD",
    year: 2021,
    price: 6900000,
    status: "available",
    description: "Highly maintained KIA Sportage FWD. Single owner driven, ceramic coated body, pristine condition.",
    imageUrls: ["https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80"]
  },
  {
    id: "fallback-6",
    make: "Toyota",
    model: "Prado TX-L 2.7",
    year: 2018,
    price: 21500000,
    status: "available",
    description: "Unregistered Toyota Land Cruiser Prado TX-L 2.7. Sunroof, Modellista bodykit, full option luxury 4x4.",
    imageUrls: ["https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80"]
  }
];

// Fetch inventory directly from Database server-side
async function getCars() {
  try {
    const dbCars = await db.car.findMany({
      orderBy: { createdAt: "desc" },
    });

    if (dbCars.length > 0) {
      return dbCars.map((car) => ({
        ...car,
        price: Number(car.price),
      }));
    }
    return FALLBACK_CARS;
  } catch (err) {
    console.error("getCars error:", err);
    return FALLBACK_CARS;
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
        <Hero />

        {/* ── Storytelling Features Strip ────────────────────────────────────────────────── */}
        <section id="about" className="py-32 relative z-10 overflow-hidden" aria-label="Key features">
          {/* Ambient Floating Yellow Light Orbs */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#f5c518]/10 blur-[150px] rounded-full pointer-events-none z-0" />
          <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#f5c518]/12 blur-[130px] rounded-full pointer-events-none z-0" />

          <div className="container max-w-5xl mx-auto px-6 relative z-10">
            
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
        <section className={`${styles.inventory} relative overflow-hidden`} id="inventory" aria-label="Featured inventory">
          {/* Ambient Center Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#f5c518]/10 blur-[160px] rounded-full pointer-events-none z-0" />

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
              <div className="bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#181818] border border-[#f5c518]/30 rounded-2xl p-8 shadow-[0_15px_40px_rgba(0,0,0,0.7),_0_0_30px_rgba(245,197,24,0.1),_inset_0_1px_0_rgba(255,255,255,0.08)] text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-[2px] bg-gradient-to-r from-transparent via-[#f5c518] to-transparent" />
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

        {/* ── Hyper-Luxury CTA Banner ────────────────────────────────────────────── */}
        <section className="pb-24 pt-8 relative z-10" aria-label="Call to action">
          {/* Glowing Golden Ambient Aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#f5c518]/20 blur-[130px] rounded-full pointer-events-none z-0" />

          <div className="container relative z-10 max-w-5xl mx-auto px-6">
            <ScrollReveal>
              <TiltCard className="w-full">
                <div
                  className="relative rounded-3xl p-10 md:p-14 overflow-hidden bg-gradient-to-br from-[#1e1b12] via-[#141414] to-[#1a170d] border border-[#f5c518]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9),_0_0_50px_rgba(245,197,24,0.2),_inset_0_1px_0_rgba(255,255,255,0.15)] flex flex-col md:flex-row items-center justify-between gap-8"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Top Golden Light Beam */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#f5c518] to-transparent pointer-events-none" />
                  
                  {/* Glowing Ambient Light Sphere inside Card */}
                  <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#f5c518]/20 blur-3xl rounded-full pointer-events-none" />

                  {/* Left Content */}
                  <div className="flex-1 text-left" style={{ transform: "translateZ(30px)" }}>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f5c518]/15 border border-[#f5c518]/30 backdrop-blur-md mb-4 shadow-[0_0_20px_rgba(245,197,24,0.2)]">
                      <span className="text-[#f5c518] text-xs">✨</span>
                      <span className="text-xs font-extrabold text-[#f5c518] uppercase tracking-wider font-heading">
                        24/7 AI-POWERED AUTOMOTIVE CONCIERGE
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading leading-tight mb-3">
                      <span className="bg-gradient-to-r from-[#ffe580] via-[#f5c518] to-[#c89a00] bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(245,197,24,0.5)]">
                        Ready to find your perfect car?
                      </span>
                    </h2>

                    <p className="text-white/90 text-base md:text-lg font-body leading-relaxed max-w-xl">
                      Our intelligent AI assistant is available 24/7 — get live specs, instant comparisons, and schedule test drives without any appointment needed.
                    </p>
                  </div>

                  {/* Right Glowing Action Button */}
                  <div className="shrink-0" style={{ transform: "translateZ(45px)" }}>
                    <Link
                      href="/chat"
                      className="px-8 py-4 rounded-xl font-heading text-base font-black text-black bg-gradient-to-br from-[#ffe580] via-[#f5c518] to-[#c89a00] shadow-[inset_0_1px_0_rgba(255,255,255,0.7),_0_4px_0_#8a6a00,_0_10px_35px_rgba(245,197,24,0.5)] hover:translate-y-[-2px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),_0_6px_0_#8a6a00,_0_15px_45px_rgba(245,197,24,0.6)] active:translate-y-[1px] transition-all inline-flex items-center gap-3"
                      id="cta-banner-btn"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                      Chat Now — It&apos;s Free →
                    </Link>
                  </div>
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
