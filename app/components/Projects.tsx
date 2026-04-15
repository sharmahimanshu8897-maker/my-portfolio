"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import { projects } from "@/app/data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="projects" ref={ref} className={styles.section}>
      <div className={styles.headingRow}>
        <div className={styles.sectionLine} style={{ width: visible ? "48px" : "0px" }} />
        <h3
          className={`${styles.sectionTitle} gradient-text`}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-30px)",
          }}
        >
          Projects
        </h3>
      </div>

      <div className={styles.grid}>
        {projects.map((p, idx) => (
          <div
            key={p.title}
            className={styles.card}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible
                ? "translateY(0)"
                : idx % 2 === 0 ? "translateX(-40px)" : "translateX(40px)",
              transition: `opacity 0.7s ease ${0.3 + idx * 0.15}s, transform 0.7s ease ${0.3 + idx * 0.15}s`,
            }}
          >
            <div className={`${styles.corner} ${styles.cornerTL}`} />
            <div className={`${styles.corner} ${styles.cornerTR}`} />
            <div className={`${styles.corner} ${styles.cornerBL}`} />
            <div className={`${styles.corner} ${styles.cornerBR}`} />

            <span className={styles.index}>0{idx + 1}</span>
            <h4 className={styles.cardTitle}>{p.title}</h4>
            <p className={styles.cardDesc}>{p.desc}</p>

            <div className={styles.techList}>
              {p.tech.map((t) => (
                <span key={t} className={styles.techTag}>{t}</span>
              ))}
            </div>

            <a href={p.link} target="_blank" rel="noreferrer" className={`btn-bounce ${styles.viewBtn}`}>
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
