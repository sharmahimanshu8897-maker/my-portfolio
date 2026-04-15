"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Hero() {
  const { ref, visible } = useScrollAnimation(0.1);

  return (
    <section
      id="hero"
      ref={ref}
      className="px-4 sm:px-6 py-20 sm:py-28 md:py-32 text-center min-h-screen flex items-center justify-center"
    >
      <div className="w-full max-w-3xl mx-auto">

        {/* Top line expands like intro */}
        <div className="flex justify-center mb-6">
          <div
            className="h-px bg-white"
            style={{
              width: visible ? "120px" : "0px",
              transition: "width 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s",
            }}
          />
        </div>

        {/* Heading slide up */}
        <div className="overflow-hidden mb-4">
          <h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold gradient-text"
            style={{
              transform: visible ? "translateY(0)" : "translateY(100%)",
              opacity: visible ? 1 : 0,
              transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s, opacity 0.9s ease 0.2s",
            }}
          >
            Hi, I'm Himanshu
          </h2>
        </div>

        {/* Subtitle fade in */}
        <div className="overflow-hidden">
          <p
            className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-2"
            style={{
              transform: visible ? "translateY(0)" : "translateY(40px)",
              opacity: visible ? 1 : 0,
              transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.4s, opacity 0.9s ease 0.4s",
            }}
          >
            I am a Frontend Developer. I build modern websites using Next.js, React, and Tailwind CSS.
          </p>
        </div>

        {/* Buttons */}
        <div
          className="mt-8 sm:mt-12 flex justify-center gap-4 sm:gap-6 flex-wrap"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}
        >
          <a
            href="#projects"
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-green-400 to-cyan-400 text-slate-950 font-bold text-base sm:text-lg hover:scale-110 hover:shadow-lg hover:shadow-green-400/50 transition-all duration-300"
            style={{ animation: "float 3s ease-in-out infinite" }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-full border-2 border-green-400 text-green-400 font-bold text-base sm:text-lg hover:bg-green-400/10 hover:shadow-lg hover:shadow-green-400/30 transition-all duration-300"
            style={{ animation: "float 3s ease-in-out 0.5s infinite" }}
          >
            Contact Me
          </a>
        </div>

        {/* Bottom line */}
        <div className="flex justify-center mt-10">
          <div
            className="h-px bg-white/20"
            style={{
              width: visible ? "120px" : "0px",
              transition: "width 0.8s cubic-bezier(0.4,0,0.2,1) 0.8s",
            }}
          />
        </div>

      </div>
    </section>
  );
}
