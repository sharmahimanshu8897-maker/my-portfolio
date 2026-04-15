"use client";
import Link from "next/link";
import { useState } from "react";

const navLinks = ["about", "skills", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="w-full sticky top-0 z-50 border-b border-green-500/30 bg-gradient-to-b from-slate-950/80 to-slate-950/50 backdrop-blur-md"
      style={{ animation: "fadeInDown 0.8s ease" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

        <Link href="/" className="text-xl sm:text-2xl font-bold gradient-text hover:scale-110 transition-transform duration-300">
          Himanshu
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
          {navLinks.map((item) => (
            <Link
              key={item}
              href={`#${item}`}
              className="relative text-gray-300 hover:text-green-400 transition-all duration-300 group capitalize"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <a
            href="/documents/Himanshu_resume.pdf"
            download
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-cyan-500 text-slate-950 font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
          >
            Download CV
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-green-400 transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-6 h-0.5 bg-green-400 transition-all duration-300 ${open ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-green-400 transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"} border-t border-green-500/20`}>
        <div className="px-5 py-4 flex flex-col gap-4">
          {navLinks.map((item) => (
            <Link
              key={item}
              href={`#${item}`}
              className="text-gray-300 hover:text-green-400 transition-colors capitalize text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              {item}
            </Link>
          ))}
          <a
            href="/documents/Himanshu_resume.pdf"
            download
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-cyan-500 text-slate-950 font-semibold text-sm text-center"
            onClick={() => setOpen(false)}
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}
