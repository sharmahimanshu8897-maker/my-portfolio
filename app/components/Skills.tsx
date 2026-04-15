"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const groups = [
  { title: "Languages & Frameworks", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"], border: "border-green-400",  text: "text-green-400",  bg: "bg-green-500/5" },
  { title: "Tools",                  items: ["Git", "GitHub", "VS Code", "Figma", "Postman"],              border: "border-blue-400",   text: "text-blue-400",   bg: "bg-blue-500/5" },
  { title: "Other",                  items: ["Responsive Design", "UI/UX Basics"],                         border: "border-purple-400", text: "text-purple-400", bg: "bg-purple-500/5" },
  { title: "AI Tools",               items: ["ChatGPT", "GitHub Copilot", "AI Code Assistants"],           border: "border-cyan-400",   text: "text-cyan-400",   bg: "bg-cyan-500/5" },
];

export default function Skills() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="skills"
      ref={ref}
      className="px-4 sm:px-6 py-16 sm:py-20 max-w-4xl mx-auto"
    >
      {/* Heading with line */}
      <div className="flex items-center gap-4 mb-8 sm:mb-10">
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
          Skills
        </h3>
      </div>

      {groups.map((g, gi) => (
        <div key={g.title} className="mb-8 sm:mb-12">
          {/* Group title with counter */}
          <div className="flex items-center gap-3 mb-4 sm:mb-5">
            <span
              className="text-white/20 text-xs font-mono"
              style={{
                opacity: visible ? 1 : 0,
                transition: `opacity 0.5s ease ${0.3 + gi * 0.1}s`,
              }}
            >
              0{gi + 1}
            </span>
            <h4
              className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease ${0.3 + gi * 0.15}s, transform 0.6s ease ${0.3 + gi * 0.15}s`,
              }}
            >
              {g.title}
            </h4>
            <div
              className="flex-1 h-px bg-white/10"
              style={{
                transform: visible ? "scaleX(1)" : "scaleX(0)",
                transformOrigin: "left",
                transition: `transform 0.7s ease ${0.4 + gi * 0.15}s`,
              }}
            />
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {g.items.map((item, idx) => (
              <span
                key={item}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border-2 font-semibold text-xs sm:text-sm hover:scale-110 transition-all duration-300 ${g.border} ${g.text} ${g.bg}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.8)",
                  transition: `opacity 0.5s ease ${0.5 + gi * 0.1 + idx * 0.06}s, transform 0.5s ease ${0.5 + gi * 0.1 + idx * 0.06}s`,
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
