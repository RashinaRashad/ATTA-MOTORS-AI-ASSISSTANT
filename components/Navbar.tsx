"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  // Hide Navbar completely on the AI Chat Interface page
  if (pathname === "/chat") return null;

  return (
    <nav className={styles.nav} role="navigation" aria-label="Main navigation">
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="ATTA Motors home">
          <span className={styles.logoAccent}>ATTA</span>
          <span className={styles.logoMain}> MOTORS</span>
        </Link>

        {/* Links */}
        <div className={styles.links}>
          <Link
            href="/"
            className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}
          >
            Home
          </Link>
          <Link
            href="/#inventory"
            className={`${styles.link} ${pathname.includes("#inventory") ? styles.active : ""}`}
          >
            Inventory
          </Link>
          <Link
            href="/about"
            className={`${styles.link} ${pathname === "/about" ? styles.active : ""}`}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className={`${styles.link} ${pathname === "/contact" ? styles.active : ""}`}
          >
            Contact
          </Link>
          <Link
            href="/chat"
            className={`${styles.link} ${pathname === "/chat" ? styles.active : ""}`}
          >
            AI Assistant
          </Link>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl bg-white/10 dark:bg-white/5 border border-white/10 flex items-center justify-center text-lg hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
            aria-label="Toggle Dark and Light theme"
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {/* CTA Button */}
          <Link href="/chat" className={`btn btn-primary ${styles.cta}`} id="nav-chat-btn">
            Chat with AI
          </Link>
        </div>
      </div>
    </nav>
  );
}
