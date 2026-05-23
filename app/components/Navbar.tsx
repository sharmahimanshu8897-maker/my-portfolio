"use client";
import Link from "next/link";
import { useState } from "react";
import styles from "./Navbar.module.css";

const navLinks = ["about", "skills", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={`${styles.logo} gradient-text`}>
          Himanshu
        </Link>

        {/* Desktop nav */}
        <div className={styles.desktopNav}>
          {navLinks.map((item) => (
            <Link key={item} href={`#${item}`} className={styles.navLink}>
              {item}
              <span className={styles.navLinkUnderline} />
            </Link>
          ))}
          <a
            href="/HimanshuResume.pdf"
            download="HimanshuResume.pdf"
            className={`btn-bounce ${styles.cvBtn}`}
          >
            Download CV
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${open ? styles.bar1Open : ""}`} />
          <span className={`${styles.bar} ${open ? styles.bar2Open : ""}`} />
          <span className={`${styles.bar} ${open ? styles.bar3Open : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}>
        <div className={styles.mobileInner}>
          {navLinks.map((item) => (
            <Link
              key={item}
              href={`#${item}`}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {item}
            </Link>
          ))}
          <a
            href="/HimanshuResume.pdf"
            download="HimanshuResume.pdf"
            className={styles.mobileCvBtn}
            onClick={() => setOpen(false)}
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}
