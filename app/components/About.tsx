"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function About() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="about"
      ref={ref}
      className="px-4 sm:px-6 py-16 sm:py-20 max-w-4xl mx-auto"
    >
      {/* Section label like intro — line + title */}
      <div className="flex items-center gap-4 mb-6 sm:mb-8 overflow-hidden">
        <div
          className="h-px bg-white"
          style={{
            width: visible ? "48px" : "0px",
            transition: "width 0.7s cubic-bezier(0.4,0,0.2,1) 0.1s",
          }}
        />
        <h3
          className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-30px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          About Me
        </h3>
      </div>

      <div
        className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-2xl p-6 sm:p-8 md:p-10 hover:border-green-500/60 transition-all duration-300"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease 0.35s, transform 0.8s ease 0.35s",
          animation: "glow-box 3s ease-in-out infinite",
        }}
      >
        {/* Corner accent */}
        <div className="flex justify-between mb-6">
          <div
            className="w-6 h-6 border-t border-l border-white/30"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.5s ease 0.6s",
            }}
          />
          <div
            className="w-6 h-6 border-t border-r border-white/30"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.5s ease 0.7s",
            }}
          />
        </div>

        <p className="text-base sm:text-lg text-gray-200 leading-relaxed mb-4 sm:mb-6">
          Hi, I'm <span className="text-green-400 font-semibold">Himanshu</span>, a passionate
          <span className="text-cyan-400 font-semibold"> Frontend Developer</span> who enjoys
          building modern, responsive, and user-friendly websites. I focus on creating
          clean UI, smooth animations, and visually appealing web experiences.
        </p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-4 sm:mb-6">
          I primarily work with technologies like
          <span className="text-green-400 font-semibold"> Next.js</span>,
          <span className="text-green-400 font-semibold"> React</span>, and
          <span className="text-green-400 font-semibold"> Tailwind CSS</span>.
          I enjoy turning ideas into real-world web applications and continuously
          learning new technologies to improve my skills.
        </p>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          My goal is to build fast, scalable, and beautiful websites that provide
          the best user experience.
        </p>

        <div className="flex justify-between mt-6">
          <div
            className="w-6 h-6 border-b border-l border-white/30"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.5s ease 0.8s",
            }}
          />
          <div
            className="w-6 h-6 border-b border-r border-white/30"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.5s ease 0.9s",
            }}
          />
        </div>
      </div>
    </section>
  );
}
