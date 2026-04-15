"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import styles from "./About.module.css";

export default function About() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="about" ref={ref} className={styles.section}>
      <div className={styles.headingRow}>
        <div className={styles.sectionLine} style={{ width: visible ? "48px" : "0px" }} />
        <h3
          className={`${styles.sectionTitle} gradient-text`}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-30px)",
          }}
        >
          About Me
        </h3>
      </div>

      <div
        className={styles.card}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <div className={styles.cornersTop}>
          <div className={styles.cornerTL} style={{ opacity: visible ? 1 : 0 }} />
          <div className={styles.cornerTR} style={{ opacity: visible ? 1 : 0 }} />
        </div>

        <p className={styles.textLg}>
          Hi, I'm <span className={styles.green}>Himanshu</span>, a passionate
          <span className={styles.cyan}> Frontend Developer</span> who enjoys
          building modern, responsive, and user-friendly websites. I focus on creating
          clean UI, smooth animations, and visually appealing web experiences.
        </p>
        <p className={styles.textMd}>
          I primarily work with technologies like
          <span className={styles.green}> Next.js</span>,
          <span className={styles.green}> React</span>, and
          <span className={styles.green}> Tailwind CSS</span>.
          I enjoy turning ideas into real-world web applications and continuously
          learning new technologies to improve my skills.
        </p>
        <p className={styles.textMd} style={{ marginBottom: 0 }}>
          My goal is to build fast, scalable, and beautiful websites that provide
          the best user experience.
        </p>

        <div className={styles.cornersBottom}>
          <div className={styles.cornerBL} style={{ opacity: visible ? 1 : 0 }} />
          <div className={styles.cornerBR} style={{ opacity: visible ? 1 : 0 }} />
        </div>
      </div>
    </section>
  );
}
