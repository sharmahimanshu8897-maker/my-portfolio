"use client";
import { useEffect, useState } from "react";
import styles from "./IntroAnimation.module.css";

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit" | "done">("enter");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 1000);
    const t2 = setTimeout(() => setPhase("exit"), 2400);
    const t3 = setTimeout(() => setPhase("done"), 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (phase === "done") return null;

  const visible = phase !== "enter";
  const exiting = phase === "exit";

  return (
    <div className={`${styles.overlay} ${exiting ? styles.overlayExiting : ""}`}>

      {/* Grid lines */}
      <div className={styles.grid}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={`v${i}`} className={styles.gridLineV} style={{ left: `${(i + 1) * 10}%` }} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={`h${i}`} className={styles.gridLineH} style={{ top: `${(i + 1) * 12.5}%` }} />
        ))}
      </div>

      {/* Corner brackets */}
      {[styles.cornerTL, styles.cornerTR, styles.cornerBL, styles.cornerBR].map((cls, i) => (
        <div
          key={i}
          className={`${styles.corner} ${cls}`}
          style={{ opacity: visible ? 1 : 0 }}
        />
      ))}

      {/* Center content */}
      <div className={styles.content}>
        <div
          className={styles.topLine}
          style={{ width: visible ? "200px" : "0px" }}
        />

        <div className={styles.nameWrap}>
          <h1
            className={styles.name}
            style={{ transform: visible ? "translateY(0)" : "translateY(100%)" }}
          >
            Himanshu
          </h1>
        </div>

        <div className={styles.roleWrap}>
          <p
            className={styles.role}
            style={{ transform: visible ? "translateY(0)" : "translateY(100%)" }}
          >
            Frontend Developer
          </p>
        </div>

        <div
          className={styles.bottomLine}
          style={{ width: visible ? "200px" : "0px" }}
        />

        <div className={styles.loadingTrack}>
          <div
            className={`${styles.loadingBar} ${phase === "hold" || phase === "exit" ? styles.loadingBarFull : ""}`}
            style={{ width: phase === "enter" ? "0%" : "100%" }}
          />
        </div>
      </div>

      {/* Exit wipe */}
      <div className={`${styles.wipe} ${exiting ? styles.wipeExiting : ""}`} />
    </div>
  );
}
