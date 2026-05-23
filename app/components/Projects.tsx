"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import { projects } from "@/app/data/projects";
import Image from "next/image";
import { useState } from "react";
import styles from "./Projects.module.css";

export default function Projects() {
  const { ref, visible } = useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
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
              className={styles.cardWrapper}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0)"
                  : idx % 2 === 0 ? "translateX(-40px)" : "translateX(40px)",
                transition: `opacity 0.7s ease ${0.3 + idx * 0.15}s, transform 0.7s ease ${0.3 + idx * 0.15}s`,
              }}
            >
              <div className={styles.card}>
                <div className={`${styles.corner} ${styles.cornerTL}`} />
                <div className={`${styles.corner} ${styles.cornerTR}`} />
                <div className={`${styles.corner} ${styles.cornerBL}`} />
                <div className={`${styles.corner} ${styles.cornerBR}`} />

                {p.image && (
                  <div 
                    className={styles.imageContainer}
                    onClick={() => setSelectedImage(p.image)}
                  >
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className={styles.projectImage}
                    />
                    <div className={styles.imageOverlay}>
                      <div className={styles.eyeIcon}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                <span className={styles.index}>0{idx + 1}</span>
                <h4 className={styles.cardTitle}>{p.title}</h4>
                <p className={styles.cardDesc}>{p.desc}</p>

                <div className={styles.techList}>
                  {p.tech.map((t) => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>

                {p.showLink !== false && (
                  <a 
                    href={p.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className={`btn-bounce ${styles.viewBtn}`}
                  >
                    View Project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className={styles.lightboxOverlay}
          onClick={() => setSelectedImage(null)}
        >
          <div className={styles.lightboxContent}>
            <button 
              className={styles.closeBtn}
              onClick={() => setSelectedImage(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <Image
              src={selectedImage}
              alt="Project preview"
              fill
              className={styles.lightboxImage}
            />
          </div>
        </div>
      )}
    </>
  );
}
