"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Contact() {
  const { ref, visible } = useScrollAnimation();

  return (
    <section
      id="contact"
      ref={ref}
      className="px-4 sm:px-6 py-8 sm:py-12 max-w-4xl mx-auto"
    >
      {/* Heading */}
      <div className="flex items-center gap-4 mb-4 sm:mb-6">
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
        className="relative bg-white border border-gray-100 rounded-2xl p-5 sm:p-7 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease 0.35s, transform 0.8s ease 0.35s",
        }}
      >
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gray-100" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.7s" }} />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gray-100" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.75s" }} />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gray-100" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.8s" }} />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gray-100" style={{ opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.85s" }} />

        <p className="text-sm sm:text-base text-gray-500 mb-4">
          If you have a project in mind or want to collaborate, feel free to contact me. I'm always open to discussing new opportunities.
        </p>

        {[
          { label: "Email:",    value: "sharmahimanshu8897@gmail.com", color: "text-violet-600", href: "mailto:sharmahimanshu8897@gmail.com", delay: "0.5s" },
          { label: "Phone:",    value: "+91 7590031749",               color: "text-teal-600",   delay: "0.6s" },
          { label: "Location:", value: "India",                        color: "text-pink-500",   delay: "0.7s" },
        ].map(({ label, value, color, href, delay }) => (
          <p
            key={label}
            className={`text-sm sm:text-base font-semibold mb-2 break-all ${color}`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-20px)",
              transition: `opacity 0.6s ease ${delay}, transform 0.6s ease ${delay}`,
            }}
          >
            {label}{" "}
            {href ? <a href={href} className="hover:opacity-75 transition-opacity">{value}</a> : value}
          </p>
        ))}
      </div>

      <div
        className="mt-4 sm:mt-6 flex gap-4 sm:gap-6 justify-center flex-wrap"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.7s ease 0.8s, transform 0.7s ease 0.8s",
        }}
      >
        <a
          href="https://github.com/sharmahimanshu8897-maker"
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
