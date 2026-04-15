import { projects } from "@/app/data/projects";
export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20 max-w-4xl mx-auto" style={{
      animation: 'fadeInUp 0.8s ease'
    }}>
      <h3 className="text-5xl font-bold gradient-text mb-12">Projects</h3>

      <div className="mt-10 grid md:grid-cols-2 gap-8">
        {projects.map((p, idx) => (
          <div 
            key={p.title} 
            className="p-8 rounded-2xl border-2 border-green-500/30 bg-gradient-to-br from-green-500/5 to-cyan-500/5 hover:border-green-400 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2"
            style={{
              animation: `fadeInUp 0.6s ease ${0.15 * idx}s both`
            }}
          >
            <h4 className="text-2xl font-bold text-green-400">{p.title}</h4>
            <p className="mt-3 text-gray-300 text-base">{p.desc}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-3 py-1 rounded-full border border-cyan-400/50 text-cyan-300 bg-cyan-500/10">
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="block mt-6 text-green-400 font-semibold text-sm hover:text-green-300 hover:translate-x-2 transition-all duration-300"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
