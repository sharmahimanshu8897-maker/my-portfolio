import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full sticky top-0 z-50 border-b border-green-500/30 bg-gradient-to-b from-slate-950/80 to-slate-950/50 backdrop-blur-md animate-in fade-in duration-500" style={{
      animation: 'fadeInDown 0.8s ease'
    }}>
      <div className="max-w-5xl  mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold gradient-text hover:scale-110 transition-transform duration-300">
          Himanshu 
        </Link>

        <div className=" flex gap-8 text-sm font-medium ">
          <Link href="#about" className="relative mt-3  text-gray-300   hover:text-green-400 transition-all duration-300 group">
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="#skills" className="relative mt-3 text-gray-300 hover:text-green-400 transition-all duration-300 group">
            Skills
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="#projects" className="relative mt-3 text-gray-300 hover:text-green-400 transition-all duration-300 group">
            Projects
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="#contact" className="relative mt-3 text-gray-300 hover:text-green-400 transition-all duration-300 group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 to-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <a 
            href="/documents/Himanshu_resume.pdf" 
            download
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-cyan-500 text-slate-950 font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}
