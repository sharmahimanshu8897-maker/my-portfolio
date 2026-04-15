"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import styles from "./Skills.module.css";

const groups = [
  {
    title: "Languages & Frameworks",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"],
    color: styles.green,
    shadow: "rgba(74,222,128,0.35)",
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Figma", "Postman"],
    color: styles.blue,
    shadow: "rgba(96,165,250,0.35)",
  },
  {
    title: "Other",
    items: ["Responsive Design", "UI/UX Basics"],
    color: styles.purple,
    shadow: "rgba(192,132,252,0.35)",
  },
  {
    title: "AI Tools",
    items: ["ChatGPT", "GitHub Copilot", "AI Code Assistants"],
    color: styles.cyan,
    shadow: "rgba(34,211,238,0.35)",
  },
];

export default function Skills() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="skills" ref={ref} className={styles.section}>
      <div className={styles.headingRow}>
        <div className={styles.sectionLine} style={{ width: visible ? "48px" : "0px" }} />
        <h3
          className={`${styles.sectionTitle} gradient-text`}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-30px)",
          }}
        >
          Skills
        </h3>
      </div>

      {groups.map((g, gi) => (
        <div key={g.title} className={styles.group}>
          <div className={styles.groupHeader}>
            <span
              className={styles.counter}
              style={{
                opacity: visible ? 1 : 0,
                // @ts-ignore
                "--delay": `${0.3 + gi * 0.1}s`,
              }}
            >
              0{gi + 1}
            </span>
            <h4
              className={`${styles.groupTitle} gradient-text`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                // @ts-ignore
                "--delay": `${0.3 + gi * 0.15}s`,
              }}
            >
              {g.title}
            </h4>
            <div
              className={styles.divider}
              style={{
                transform: visible ? "scaleX(1)" : "scaleX(0)",
                // @ts-ignore
                "--delay": `${0.4 + gi * 0.15}s`,
              }}
            />
          </div>

          <div className={styles.badges}>
            {g.items.map((item, idx) => (
              <span
                key={item}
                className={`${styles.badge} ${g.color}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.8)",
                  // @ts-ignore
                  "--delay": `${0.5 + gi * 0.1 + idx * 0.06}s`,
                  "--shadow-color": g.shadow,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
