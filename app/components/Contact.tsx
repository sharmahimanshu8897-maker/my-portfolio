"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import styles from "./Contact.module.css";

const contactInfo = [
  { label: "Email:",    value: "sharmahimanshu8897@gmail.com", colorClass: styles.violet, href: "mailto:sharmahimanshu8897@gmail.com", delay: "0.5s" },
  { label: "Phone:",    value: "+91 7590031749",               colorClass: styles.teal,   delay: "0.6s" },
  { label: "Location:", value: "India",                        colorClass: styles.pink,   delay: "0.7s" },
];

export default function Contact() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section id="contact" ref={ref} className={styles.section}>
      <div className={styles.headingRow}>
        <div className={styles.sectionLine} style={{ width: visible ? "48px" : "0px" }} />
        <h3
          className={`${styles.sectionTitle} gradient-text`}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-30px)",
          }}
        >
          Get In Touch
        </h3>
      </div>

      <div
        className={styles.card}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <div className={`${styles.corner} ${styles.cornerTL}`} style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.7s" }} />
        <div className={`${styles.corner} ${styles.cornerTR}`} style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.75s" }} />
        <div className={`${styles.corner} ${styles.cornerBL}`} style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.8s" }} />
        <div className={`${styles.corner} ${styles.cornerBR}`} style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.85s" }} />

        <p className={styles.desc}>
          If you have a project in mind or want to collaborate, feel free to contact me. I'm always open to discussing new opportunities.
        </p>

        {contactInfo.map(({ label, value, colorClass, href, delay }) => (
          <p
            key={label}
            className={`${styles.infoRow} ${colorClass}`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-20px)",
              // @ts-ignore
              "--delay": delay,
            }}
          >
            {label}{" "}
            {href ? <a href={href}>{value}</a> : value}
          </p>
        ))}
      </div>

      <div
        className={styles.socialRow}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
        }}
      >
        <a
          href="https://github.com/sharmahimanshu8897-maker"
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-bounce ${styles.githubBtn}`}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/himanshu-sharma-59389128a/"
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-bounce ${styles.linkedinBtn}`}
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
