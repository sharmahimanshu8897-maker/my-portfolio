"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import styles from "./Hero.module.css";

export default function Hero() {
  const { ref, visible } = useScrollAnimation(0.1);

  return (
    <section id="hero" ref={ref} className={styles.section}>
      <div className={styles.inner}>

        

        <div className={styles.headingWrap}>
          <h2
            className={`${styles.heading} gradient-text`}
            style={{
              transform: visible ? "translateY(0)" : "translateY(100%)",
              opacity: visible ? 1 : 0,
            }}
          >
            Hi, I'm Himanshu
          </h2>
        </div>

        <div className={styles.subtitleWrap}>
          <p
            className={styles.subtitle}
            style={{
              transform: visible ? "translateY(0)" : "translateY(40px)",
              opacity: visible ? 1 : 0,
            }}
          >
            I am a Frontend Developer. I build modern websites using Next.js, React, and Tailwind CSS.
          </p>
        </div>

        <div
          className={styles.buttons}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <a href="#projects" className={`btn-bounce ${styles.btnPrimary}`}>
            View Projects
          </a>
          <a href="#contact" className={`btn-bounce ${styles.btnSecondary}`}>
            Contact Me
          </a>
        </div>

        

      </div>
    </section>
  );
}
