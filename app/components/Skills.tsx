const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"];

const tools = ["Git", "GitHub", "VS Code", "Figma", "Postman"];

const other = ["Responsive Design", "UI/UX Basics"];

const aiTools = ["ChatGPT", "GitHub Copilot", "AI Code Assistants"];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 py-20 max-w-4xl mx-auto"
      style={{ animation: "fadeInUp 0.8s ease" }}
    >
      <h3 className="text-5xl font-bold gradient-text mb-8">Skills</h3>

      {/* Skills */}
      <div className="flex flex-wrap gap-4 mb-12">
        {skills.map((skill, idx) => (
          <span
            key={skill}
            className="px-6 py-3 rounded-full border-2 border-green-400 text-green-400 font-semibold text-sm bg-green-500/5 hover:bg-green-400/20 hover:shadow-lg hover:shadow-green-400/30 hover:scale-110 transition-all duration-300"
            style={{ animation: `fadeInUp 0.5s ease ${0.1 * idx}s both` }}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Tools */}
      <h3 className="text-4xl font-bold gradient-text mb-6">Tools</h3>
      <div className="flex flex-wrap gap-4 mb-12">
        {tools.map((tool, idx) => (
          <span
            key={tool}
            className="px-6 py-3 rounded-full border-2 border-blue-400 text-blue-400 font-semibold text-sm bg-blue-500/5 hover:bg-blue-400/20 hover:shadow-lg hover:shadow-blue-400/30 hover:scale-110 transition-all duration-300"
            style={{ animation: `fadeInUp 0.5s ease ${0.1 * idx}s both` }}
          >
            {tool}
          </span>
        ))}
      </div>

      {/* Other */}
      <h3 className="text-4xl font-bold gradient-text mb-6">Other</h3>
      <div className="flex flex-wrap gap-4 mb-12">
        {other.map((item, idx) => (
          <span
            key={item}
            className="px-6 py-3 rounded-full border-2 border-purple-400 text-purple-400 font-semibold text-sm bg-purple-500/5 hover:bg-purple-400/20 hover:shadow-lg hover:shadow-purple-400/30 hover:scale-110 transition-all duration-300"
            style={{ animation: `fadeInUp 0.5s ease ${0.1 * idx}s both` }}
          >
            {item}
          </span>
        ))}
      </div>

      {/* AI Tools */}
      <h3 className="text-4xl font-bold gradient-text mb-6">AI Tools</h3>
      <div className="flex flex-wrap gap-4">
        {aiTools.map((tool, idx) => (
          <span
            key={tool}
            className="px-6 py-3 rounded-full border-2 border-cyan-400 text-cyan-400 font-semibold text-sm bg-cyan-500/5 hover:bg-cyan-400/20 hover:shadow-lg hover:shadow-cyan-400/30 hover:scale-110 transition-all duration-300"
            style={{ animation: `fadeInUp 0.5s ease ${0.1 * idx}s both` }}
          >
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}