import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  
  ExternalLink,
  FileText,
  Star,
  Code2,
} from "lucide-react";
import { Link } from "react-router-dom";

function Projects() {

  const [projects, setProjects] = useState([]);

  const [activeCategory, setActiveCategory] =
    useState("All");

  /* =========================
      LOAD PROJECTS
  ========================== */

  useEffect(() => {

    const savedProjects = localStorage.getItem(
      "admin-projects"
    );

    if (savedProjects) {

      const parsedProjects =
        JSON.parse(savedProjects);

      /* FEATURED FIRST */
      const sortedProjects =
        parsedProjects.sort(
          (a, b) => b.featured - a.featured
        );

      setProjects(sortedProjects);
    }

  }, []);

  /* =========================
      FILTERS
  ========================== */

  const categories = [
    "All",
    "Web Development",
    "Machine Learning",
    "Artificial Intelligence",
    "Data Science",
    "Full Stack",
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  const featuredProject =
    projects.find(
      (project) => project.featured
    );

  return (
    <section className="min-h-screen px-6 pt-36 pb-20 bg-[#050816] text-white">

      <div className="max-w-7xl mx-auto">

        {/* PAGE TITLE */}
        <div className="mb-20">

          <p className="text-cyan-400 tracking-[8px] uppercase text-sm mb-6">
            Projects
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Featured &{" "}
            <span className="text-cyan-400">
              Case Studies
            </span>
          </h1>

        </div>

        {/* FEATURED PROJECT */}
        {featuredProject && (

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[40px] border border-cyan-400/30 bg-[#111827]/70 backdrop-blur-xl mb-24 shadow-[0_0_50px_rgba(34,211,238,0.15)]"
          >

            {/* GLOW */}
            <div className="absolute inset-0 bg-cyan-400/5 blur-3xl"></div>

            <div className="grid lg:grid-cols-2 gap-10 relative z-10">

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />

              </div>

              {/* CONTENT */}
              <div className="p-10 md:p-14 flex flex-col justify-center">

                {/* FEATURED BADGE */}
                <div className="flex items-center gap-3 mb-6">

                  <div className="bg-cyan-400 text-black px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">

                    <Star size={16} />

                    Featured Project

                  </div>

                  <div className="bg-white/10 px-4 py-2 rounded-full text-sm">
                    {featuredProject.category}
                  </div>

                </div>

                {/* TITLE */}
                <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">

                  {featuredProject.title}

                </h2>

                {/* DESCRIPTION */}
                <p className="text-gray-400 text-lg leading-8 mb-8">

                  {featuredProject.description}

                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mb-10">

                  {featuredProject.techStack
                    ?.split(",")
                    .map((tech, index) => (

                      <div
                        key={index}
                        className="bg-cyan-400/10 border border-cyan-400/20 px-4 py-2 rounded-full text-sm text-cyan-300"
                      >
                        {tech.trim()}
                      </div>

                    ))}

                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-4">

                  {/* GITHUB */}
                  {featuredProject.github && (

                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >

                      <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-6 py-4 rounded-2xl font-semibold transition duration-300 flex items-center gap-3">

                        <Code2 size={20} />

                        GitHub

                      </button>

                    </a>

                  )}

                  {/* LIVE DEMO */}
                  {featuredProject.liveDemo && (

                    <a
                      href={featuredProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >

                      <button className="border border-white/10 hover:border-cyan-400 hover:text-cyan-400 px-6 py-4 rounded-2xl transition duration-300 flex items-center gap-3">

                        <ExternalLink size={20} />

                        Live Demo

                      </button>

                    </a>

                  )}

                  {/* CASE STUDY */}
                  <Link to="/project/1">

                    <button className="border border-white/10 hover:border-cyan-400 hover:text-cyan-400 px-6 py-4 rounded-2xl transition duration-300 flex items-center gap-3">

                      <FileText size={20} />

                      Case Study

                    </button>

                  </Link>

                </div>

              </div>

            </div>

          </motion.div>

        )}

        {/* FILTERS */}
        <div className="flex flex-wrap gap-4 mb-14">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`px-8 py-3 rounded-2xl border transition-all duration-300

              ${
                activeCategory === category
                  ? "bg-cyan-400 text-black border-cyan-400"
                  : "border-white/10 text-gray-300 hover:border-cyan-400 hover:text-cyan-400"
              }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* ALL PROJECTS */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {filteredProjects.map(
            (project, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group bg-[#111827]/70 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)] transition-all duration-500"
              >

                {/* IMAGE */}
                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-60 object-cover group-hover:scale-110 transition duration-700"
                  />

                </div>

                {/* CONTENT */}
                <div className="p-7">

                  {/* TOP */}
                  <div className="flex items-center justify-between mb-4">

                    <div className="bg-cyan-400/10 border border-cyan-400/20 px-4 py-2 rounded-full text-sm text-cyan-300">

                      {project.category}

                    </div>

                    {project.featured && (

                      <Star
                        className="text-cyan-400"
                        size={20}
                      />

                    )}

                  </div>

                  {/* TITLE */}
                  <h2 className="text-2xl font-bold mb-4">

                    {project.title}

                  </h2>

                  {/* DESCRIPTION */}
                  <p className="text-gray-400 leading-7 mb-6">

                    {project.description}

                  </p>

                  {/* BUTTONS */}
                  <div className="flex flex-wrap gap-3">

                    {project.github && (

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >

                        <button className="bg-cyan-400 text-black px-4 py-3 rounded-xl font-medium hover:bg-cyan-300 transition flex items-center gap-2">

                          <Code2 size={18} />

                          GitHub

                        </button>

                      </a>

                    )}

                    {project.liveDemo && (

                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >

                        <button className="border border-white/10 hover:border-cyan-400 hover:text-cyan-400 px-4 py-3 rounded-xl transition flex items-center gap-2">

                          <ExternalLink size={18} />

                          Demo

                        </button>

                      </a>

                    )}

                    <Link to="/project/1">

                      <button className="border border-white/10 hover:border-cyan-400 hover:text-cyan-400 px-4 py-3 rounded-xl transition flex items-center gap-2">

                        <FileText size={18} />

                        Case Study

                      </button>

                    </Link>

                  </div>

                </div>

              </motion.div>

            )
          )}

        </div>

      </div>

    </section>
  );
}

export default Projects;