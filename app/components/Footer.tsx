"use client";
import Link from "next/link";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Footer() {
  const { ref, visible } = useScrollAnimation(0.05);

  return (
    <footer
      ref={ref}
      className="px-4 sm:px-6 py-10 sm:py-12 border-t border-green-500/30 bg-gradient-to-b from-slate-950/50 to-slate-950/80 text-center text-gray-400"
    >
      {/* Top line expand */}
      <div className="flex justify-center mb-6">
        <div
          className="h-px bg-white/20"
          style={{
            width: visible ? "200px" : "0px",
            transition: "width 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s",
          }}
        />
      </div>

      <div
        className="flex justify-center gap-4 sm:gap-8 mb-5 sm:mb-6 flex-wrap max-w-4xl mx-auto text-sm sm:text-base"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s",
        }}
      >
        {[
          { href: "#hero",     label: "Home" },
          { href: "#about",    label: "About" },
          { href: "#projects", label: "Projects" },
          { href: "#contact",  label: "Contact" },
        ].map(({ href, label }) => (
          <Link key={href} href={href} className="hover:text-green-400 transition-colors duration-300 font-medium">
            {label}
          </Link>
        ))}
      </div>

      <p
        className="text-gray-400 mb-5 sm:mb-6 text-sm sm:text-base"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 0.45s",
        }}
      >
        Building modern and responsive web experiences.
      </p>

      <div
        className="flex justify-center gap-4 sm:gap-6 mb-5 sm:mb-6 flex-wrap text-sm sm:text-base"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 0.55s",
        }}
      >
        <a href="https://github.com/himanshu0-ishu" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">GitHub</a>
        <a href="https://www.linkedin.com/in/himanshu-sharma-59389128a/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
      </div>

      <div
        className="mb-5 sm:mb-6"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 0.65s",
        }}
      >
        <Link href="#hero" className="px-5 sm:px-6 py-2 rounded-full border border-green-400 text-green-400 text-sm sm:text-base hover:bg-green-400/10 transition-all">
          Back to Top ↑
        </Link>
      </div>

      {/* Bottom line */}
      <div className="flex justify-center mb-4">
        <div
          className="h-px bg-white/20"
          style={{
            width: visible ? "200px" : "0px",
            transition: "width 0.8s cubic-bezier(0.4,0,0.2,1) 0.7s",
          }}
        />
      </div>

      <p
        className="text-xs sm:text-sm text-gray-500"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 0.8s",
        }}
      >
        © {new Date().getFullYear()} Himanshu. All rights reserved.
      </p>
    </footer>
  );
}
