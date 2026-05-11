import { useState } from "react";
import { motion } from "framer-motion";

function ProjectsSection() {

  const categories = [
    "All",
    "AI Projects",
    "Machine Learning",
    "Web Projects",
  ];

  const projects = [
    {
      title: "SafeGen AI",
      category: "AI Projects",
      description:
        "AI-powered output evaluation and self-improving intelligent system.",
      tech: ["Python", "LLMs", "GenAI"],
    },
    {
      title: "AlertX",
      category: "AI Projects",
      description:
        "AI second-brain platform for alerts, memory, and intelligent recall.",
      tech: ["React", "AI", "Automation"],
    },
    {
      title: "Jarvis Assistant",
      category: "Machine Learning",
      description:
        "Voice-controlled virtual assistant with intelligent automation.",
      tech: ["Python", "Speech AI", "Automation"],
    },
  ];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="py-32 px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >

          <p className="text-cyan-400 uppercase tracking-[6px] mb-4">
            Projects
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Featured
            <span className="text-cyan-400"> Work</span>
          </h2>

        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-16">

          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-2xl border transition duration-300
              ${
                activeCategory === category
                  ? "bg-cyan-400 text-black border-cyan-400"
                  : "border-white/10 text-gray-300 hover:border-cyan-400"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredProjects.map((project, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-lg hover:border-cyan-400/30 transition duration-500"
            >

              {/* Image Placeholder */}
              <div className="h-52 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-6xl">
                🚀
              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-3 mb-6">

                  {project.tech.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-sm"
                    >
                      {item}
                    </span>
                  ))}

                </div>

                {/* Buttons */}
                <div className="flex gap-4">

                  <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-5 py-2 rounded-xl font-medium transition duration-300">
                    Live Demo
                  </button>

                  <button className="border border-white/10 hover:border-cyan-400 px-5 py-2 rounded-xl transition duration-300">
                    GitHub
                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default ProjectsSection;