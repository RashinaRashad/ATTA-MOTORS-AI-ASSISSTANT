import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.logoAccent}>ATTA</span>
          <span className={styles.logoMain}> MOTORS</span>
          <p className={styles.tagline}>Your dream car, one conversation away.</p>
        </div>

        <div className={styles.links}>
          <div className={styles.col}>
            <h4>Navigate</h4>
            <Link href="/" className="text-[#f5c518] hover:text-[#ffe580] font-semibold">Home</Link>
            <Link href="/#inventory" className="text-[#f5c518] hover:text-[#ffe580] font-semibold">Inventory</Link>
            <Link href="/chat" className="text-[#f5c518] hover:text-[#ffe580] font-semibold">AI Assistant</Link>
          </div>
          <div className={styles.col}>
            <h4>Legal</h4>
            <span className="text-[#f5c518] font-semibold">Privacy Policy</span>
            <span className="text-[#f5c518] font-semibold">Terms of Service</span>
          </div>
          <div className={styles.col}>
            <h4>Contact & Dealership</h4>
            <span className="text-[#f5c518] font-semibold"><strong className="text-white">CEO:</strong> Muhammad Abdullah Chaudhry</span>
            <span className="text-[#f5c518] font-semibold"><strong className="text-white">Phone / WhatsApp:</strong> 03444446145</span>
            <span className="text-[#f5c518] font-semibold"><strong className="text-white">Address:</strong> Oppst. to Convey MP Check Post, Kharian Cantt</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p className="text-[#f5c518] font-bold">© {currentYear} ATTA Motors. All rights reserved.</p>
          <p className="text-[#f5c518] font-bold">Powered by OpenAI & Next.js</p>
        </div>
      </div>
    </footer>
  );
}
