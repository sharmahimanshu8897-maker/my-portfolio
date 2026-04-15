"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";
import { projects } from "@/app/data/projects";

export default function Projects() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="projects"
      ref={ref}
      className="px-4 sm:px-6 py-16 sm:py-20 max-w-4xl mx-auto"
    >
      {/* Heading */}
      <div className="flex items-center gap-4 mb-8 sm:mb-12">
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
          Projects
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
        {projects.map((p, idx) => (
          <div
            key={p.title}
            className="relative p-5 sm:p-8 rounded-2xl border-2 border-green-500/30 bg-gradient-to-br from-green-500/5 to-cyan-500/5 hover:border-green-400 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2 overflow-hidden group"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible
                ? "translateY(0)"
                : idx % 2 === 0 ? "translateX(-40px)" : "translateX(40px)",
              transition: `opacity 0.7s ease ${0.3 + idx * 0.15}s, transform 0.7s ease ${0.3 + idx * 0.15}s`,
            }}
          >
            {/* Corner brackets — white/black style */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/20 group-hover:border-white/50 transition-colors duration-300" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/20 group-hover:border-white/50 transition-colors duration-300" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/20 group-hover:border-white/50 transition-colors duration-300" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/20 group-hover:border-white/50 transition-colors duration-300" />

            {/* Index number */}
            <span className="text-white/10 text-xs font-mono mb-2 block">0{idx + 1}</span>

            <h4 className="text-xl sm:text-2xl font-bold text-green-400">{p.title}</h4>
            <p className="mt-2 sm:mt-3 text-gray-300 text-sm sm:text-base">{p.desc}</p>

            <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-2.5 sm:px-3 py-1 rounded-full border border-cyan-400/50 text-cyan-300 bg-cyan-500/10">
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="block mt-5 sm:mt-6 text-green-400 font-semibold text-sm hover:text-green-300 hover:translate-x-2 transition-all duration-300"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
