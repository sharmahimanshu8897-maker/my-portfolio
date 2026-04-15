"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Contact() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="contact"
      ref={ref}
      className="px-4 sm:px-6 py-16 sm:py-20 max-w-4xl mx-auto"
    >
      {/* Heading */}
      <div className="flex items-center gap-4 mb-6 sm:mb-8">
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
          Get In Touch
        </h3>
      </div>

      <div
        className="relative bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-2xl p-6 sm:p-8 md:p-10 hover:border-green-400/60 transition-all duration-300 overflow-hidden"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease 0.35s, transform 0.8s ease 0.35s",
        }}
      >
        {/* Corner brackets */}
        <div className="absolute top-4 left-4 w-5 h-5 border-t border-l border-white/25" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.7s" }} />
        <div className="absolute top-4 right-4 w-5 h-5 border-t border-r border-white/25" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.75s" }} />
        <div className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-white/25" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.8s" }} />
        <div className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-white/25" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.85s" }} />

        <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-6">
          If you have a project in mind or want to collaborate, feel free to contact me. I'm always open to discussing new opportunities.
        </p>

        {[
          { label: "Email:", value: "sharmahimanshu8897@gmail.com", color: "text-green-400", href: "mailto:sharmahimanshu8897@gmail.com", delay: "0.5s" },
          { label: "Phone:", value: "+91 7590031749",               color: "text-cyan-400",  delay: "0.6s" },
          { label: "Location:", value: "India",                     color: "text-purple-400", delay: "0.7s" },
        ].map(({ label, value, color, href, delay }) => (
          <p
            key={label}
            className={`text-base sm:text-lg md:text-xl ${color} font-semibold mb-2 sm:mb-3 break-all`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-20px)",
              transition: `opacity 0.6s ease ${delay}, transform 0.6s ease ${delay}`,
            }}
          >
            {label}{" "}
            {href ? (
              <a href={href} className="hover:opacity-75 transition-opacity">{value}</a>
            ) : value}
          </p>
        ))}
      </div>

      <div
        className="mt-6 sm:mt-8 flex gap-4 sm:gap-6 justify-center flex-wrap"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.7s ease 0.8s, transform 0.7s ease 0.8s",
        }}
      >
        <a
          href="https://github.com/himanshu0-ishu"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-green-400 text-green-400 font-semibold text-sm sm:text-base hover:bg-green-400/10 hover:shadow-lg hover:shadow-green-400/30 transition-all duration-300 hover:scale-110"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/himanshu-sharma-59389128a/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-cyan-400 text-cyan-400 font-semibold text-sm sm:text-base hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 hover:scale-110"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
