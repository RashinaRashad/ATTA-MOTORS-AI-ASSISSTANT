"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} role="navigation" aria-label="Main navigation">
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="ATTA Motors home">
          <span className={styles.logoAccent}>ATTA</span>
          <span className={styles.logoMain}> Motors</span>
        </Link>

        {/* Links */}
        <div className={styles.links}>
          <Link
            href="/#inventory"
            className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}
          >
            Inventory
          </Link>
          <Link
            href="/#about"
            className={styles.link}
          >
            About
          </Link>
          <Link
            href="/api/docs"
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            API Docs
          </Link>
        </div>

        {/* CTA */}
        <Link href="/chat" className={`btn btn-primary ${styles.cta}`} id="nav-chat-btn">
          Chat with AI
        </Link>
      </div>
    </nav>
  );
}
