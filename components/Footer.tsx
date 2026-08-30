import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.logoAccent}>ATTA</span>
          <span className={styles.logoMain}> Motors</span>
          <p className={styles.tagline}>Your dream car, one conversation away.</p>
        </div>

        <div className={styles.links}>
          <div className={styles.col}>
            <h4>Navigate</h4>
            <Link href="/">Home</Link>
            <Link href="/#inventory">Inventory</Link>
            <Link href="/chat">AI Assistant</Link>
          </div>
          <div className={styles.col}>
            <h4>Legal</h4>
            <span className={styles.muted}>Privacy Policy</span>
            <span className={styles.muted}>Terms of Service</span>
          </div>
          <div className={styles.col}>
            <h4>Contact & Dealership</h4>
            <span className={styles.muted}><strong>CEO:</strong> Muhammad Abdullah Chaudhry</span>
            <span className={styles.muted}><strong>Phone:</strong> 03444446145</span>
            <span className={styles.muted}><strong>Address:</strong> Oppst. to Convey MP Check Post, Kharian Cantt</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p>© {currentYear} ATTA Motors. All rights reserved.</p>
          <p className={styles.muted}>Powered by OpenAI & Next.js</p>
        </div>
      </div>
    </footer>
  );
}
