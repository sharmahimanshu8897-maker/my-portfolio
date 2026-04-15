export default function Hero() {
  return (
    <section id="hero" className="px-6 py-32 text-center min-h-screen flex items-center justify-center" style={{
      animation: 'fadeInUp 1s ease'
    }}>
      <div>
        <h2 className="text-6xl md:text-7xl font-bold gradient-text mb-4" style={{
          animation: 'fadeInUp 0.8s ease 0.2s both'
        }}>
          Hi, I'm Himanshu
        </h2>

        <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed" style={{
          animation: 'fadeInUp 0.8s ease 0.4s both'
        }}>
          I am a Frontend Developer. I build modern websites using Next.js, React, and Tailwind CSS.
        </p>

        <div className="mt-12 flex justify-center gap-6 flex-wrap" style={{
          animation: 'fadeInUp 0.8s ease 0.6s both'
        }}>
          <a
            href="#projects"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-green-400 to-cyan-400 text-slate-950 font-bold text-lg hover:scale-110 hover:shadow-lg hover:shadow-green-400/50 transition-all duration-300"
            style={{
              animation: 'float 3s ease-in-out infinite'
            }}
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-8 py-4 rounded-full border-2 border-green-400 text-green-400 font-bold text-lg hover:bg-green-400/10 hover:shadow-lg hover:shadow-green-400/30 transition-all duration-300"
            style={{
              animation: 'float 3s ease-in-out 0.5s infinite'
            }}
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
