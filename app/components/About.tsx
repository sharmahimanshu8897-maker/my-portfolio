export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-20 max-w-4xl mx-auto"
      style={{ animation: "fadeInUp 0.8s ease" }}
    >
      <h3 className="text-5xl font-bold gradient-text mb-8">About Me</h3>

      <div
        className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-2xl p-10 hover:border-green-500/60 transition-all duration-300"
        style={{ animation: "glow-box 3s ease-in-out infinite" }}
      >
        <p className="text-lg text-gray-200 leading-relaxed mb-6">
          Hi, I’m <span className="text-green-400 font-semibold">Himanshu</span>, a passionate 
          <span className="text-cyan-400 font-semibold"> Frontend Developer</span> who enjoys 
          building modern, responsive, and user-friendly websites. I focus on creating 
          clean UI, smooth animations, and visually appealing web experiences.
        </p>

        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          I primarily work with technologies like 
          <span className="text-green-400 font-semibold"> Next.js</span>, 
          <span className="text-green-400 font-semibold"> React</span>, and 
          <span className="text-green-400 font-semibold"> Tailwind CSS</span>. 
          I enjoy turning ideas into real-world web applications and continuously 
          learning new technologies to improve my skills.
        </p>

        <p className="text-lg text-gray-300 leading-relaxed">
          My goal is to build fast, scalable, and beautiful websites that provide 
          the best user experience.
        </p>
      </div>
    </section>
  );
}