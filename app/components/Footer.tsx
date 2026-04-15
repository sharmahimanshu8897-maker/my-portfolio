import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="px-6 py-12 border-t border-green-500/30 bg-gradient-to-b from-slate-950/50 to-slate-950/80 text-center text-gray-400"
      style={{ animation: "fadeInUp 0.8s ease 0.2s both" }}
    >
      {/* Navigation Links */}
      <div className="flex justify-center gap-8 mb-6 flex-wrap max-w-4xl mx-auto">
        <Link href="#hero" className="hover:text-green-400 transition-colors duration-300 font-medium">
          Home
        </Link>
        <Link href="#about" className="hover:text-green-400 transition-colors duration-300 font-medium">
          About
        </Link>
        <Link href="#projects" className="hover:text-green-400 transition-colors duration-300 font-medium">
          Projects
        </Link>
        <Link href="#contact" className="hover:text-green-400 transition-colors duration-300 font-medium">
          Contact
        </Link>
      </div>

      {/* Tagline */}
      <p className="text-gray-400 mb-6">
        Building modern and responsive web experiences.
      </p>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mb-6 flex-wrap">
        <a
          href="https://github.com/himanshu0-ishu"
          target="_blank"
          className="hover:text-green-400 transition-colors"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/himanshu-sharma-59389128a/"
          target="_blank"
          className="hover:text-cyan-400 transition-colors"
        >
          LinkedIn
        </a>
      </div>

      {/* Back to Top */}
      <div className="mb-6">
        <Link
          href="#hero"
          className="px-6 py-2 rounded-full border border-green-400 text-green-400 hover:bg-green-400/10 transition-all"
        >
          Back to Top ↑
        </Link>
      </div>

      {/* Copyright */}
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} Himanshu. All rights reserved.
      </p>
    </footer>
  );
}