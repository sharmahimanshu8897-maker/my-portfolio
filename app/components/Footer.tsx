"use client";
import Link from "next/link";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import styles from "./Footer.module.css";

const navLinks = [
  { href: "#hero",     label: "Home" },
  { href: "#about",    label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact",  label: "Contact" },
];

export default function Footer() {
  const { ref, visible } = useScrollAnimation(0.05);

  return (
    <footer ref={ref} className={styles.footer}>
      

      <div
        className={styles.navLinks}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
        }}
      >
        {navLinks.map(({ href, label }) => (
          <Link key={href} href={href} className={styles.navLink}>{label}</Link>
        ))}
      </div>

      <p className={styles.tagline} style={{ opacity: visible ? 1 : 0 }}>
        Building modern and responsive website experiences.
      </p>

      <div className={styles.socialLinks} style={{ opacity: visible ? 1 : 0 }}>
        <a href="https://github.com/himanshu0-ishu" target="_blank" rel="noopener noreferrer" className={`btn-bounce ${styles.githubBtn}`}>GitHub</a>
        <a href="https://www.linkedin.com/in/himanshu-sharma-59389128a/" target="_blank" rel="noopener noreferrer" className={`btn-bounce ${styles.linkedinBtn}`}>LinkedIn</a>
      </div>

      <div className={styles.backToTopWrap} style={{ opacity: visible ? 1 : 0 }}>
        <Link href="#hero" className={`btn-bounce ${styles.backToTop}`}>
          Back to Top ↑
        </Link>
      </div>

      

      <p className={styles.copyright} style={{ opacity: visible ? 1 : 0 }}>
        © {new Date().getFullYear()} Himanshu. All rights reserved.
      </p>
    </footer>
  );
}
