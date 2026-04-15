export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-20 max-w-4xl mx-auto"
      style={{ animation: "fadeInUp 0.8s ease" }}
    >
      <h3 className="text-5xl font-bold gradient-text mb-8">Get In Touch</h3>

      <div className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-2xl p-10 hover:border-green-400/60 transition-all duration-300">
        
        <p className="text-lg text-gray-300 mb-6">
          If you have a project in mind or want to collaborate, feel free to contact me. I'm always open to discussing new opportunities.
        </p>

        <p className="text-xl text-green-400 font-semibold mb-3">
          Email:{" "}
          <a
            href="mailto:sharmahimanshu8897@gmail.com"
            className="hover:text-green-300 transition-colors"
          >
            sharmahimanshu8897@gmail.com
          </a>
        </p>

        <p className="text-xl text-cyan-400 font-semibold mb-3">
          Phone: +91 7590031749
        </p>

        <p className="text-xl text-purple-400 font-semibold">
          Location: India
        </p>
      </div>

      <div className="mt-8 flex gap-6 justify-center flex-wrap">
        <a
          className="px-8 py-3 rounded-full border-2 border-green-400 text-green-400 font-semibold hover:bg-green-400/10 hover:shadow-lg hover:shadow-green-400/30 transition-all duration-300 hover:scale-110"
          href="https://github.com/himanshu0-ishu"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          className="px-8 py-3 rounded-full border-2 border-cyan-400 text-cyan-400 font-semibold hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 hover:scale-110"
          href="https://www.linkedin.com/in/himanshu-sharma-59389128a/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}