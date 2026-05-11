import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="min-h-screen flex items-center px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div>

          <p className="text-cyan-400 text-lg mb-4 tracking-widest">
            WELCOME TO SHIVV NEXUS
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Hi, I'm{" "}
            <span className="text-cyan-400">
              Shivam
            </span>
          </h1>

          {/* Typing Animation */}
          <TypeAnimation
            sequence={[
              "AI Engineer",
              2000,
              "Data Scientist",
              2000,
              "Problem Solver",
              2000,
              "Building Intelligent Systems",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-2xl md:text-3xl text-gray-300 mb-6 block"
          />

          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
            Passionate about building futuristic AI systems,
            intelligent applications, and modern digital experiences
            that solve real-world problems through AI and innovation.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">

            {/* Projects */}
            <a href="/projects">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-6 py-3 rounded-2xl font-semibold transition duration-300 shadow-[0_0_25px_rgba(34,211,238,0.3)]">
                View Projects
              </button>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/shivvdev08-analyst"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border border-white/20 hover:border-cyan-400 hover:text-cyan-400 px-6 py-3 rounded-2xl transition duration-300">
                GitHub
              </button>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shivam-chaudhari-30a5ba3a8/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border border-white/20 hover:border-cyan-400 hover:text-cyan-400 px-6 py-3 rounded-2xl transition duration-300">
                LinkedIn
              </button>
            </a>

            {/* Resume */}
            <a
              href="https://drive.google.com/uc?export=download&id=1oUCkRJnvKt9SWmQlEDUiNGGJMeWA0OLb"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border border-white/20 hover:border-cyan-400 hover:text-cyan-400 px-6 py-3 rounded-2xl transition duration-300">
                Resume
              </button>
            </a>

          </div>

          {/* Contact Info */}
          <div className="mt-10 space-y-2 text-gray-400">

            <p>
              📧 shivv.dev08@gmail.com
            </p>

            <p>
              📱 +91 9764635302
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center">

          <div className="relative w-[350px] h-[350px] rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-1 shadow-2xl shadow-cyan-500/20 animate-pulse">

            <div className="w-full h-full rounded-full bg-[#0b1120] flex items-center justify-center text-8xl">
              🤖
            </div>

            {/* Floating Glow */}
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl -z-10"></div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;