import { motion } from "framer-motion";

function AboutSection() {

  const skills = [
    "Python",
    "React",
    "Machine Learning",
    "Data Science",
    "Tailwind CSS",
    "MongoDB",
    "TensorFlow",
    "GenAI",
    "LLMs",
    "Linux",
    "GitHub",
    "Framer Motion",
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-3xl rounded-full"></div>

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
            About Me
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Building Intelligent
            <span className="text-cyan-400"> Digital Experiences</span>
          </h2>

        </motion.div>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          whileHover={{ y: -5 }}
          className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-10 shadow-2xl hover:border-cyan-400/30 transition duration-500"
        >

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            I'm Shivam, an aspiring AI Engineer and Data Scientist
            passionate about building futuristic AI systems,
            intelligent applications, and scalable digital products.
            My focus lies in Generative AI, Machine Learning,
            modern web technologies, and solving real-world problems
            through innovation and technology.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Currently exploring advanced AI architectures,
            full-stack development, and intelligent automation systems
            while continuously building impactful projects like SafeGen AI.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-4">

            {skills.map((skill, index) => (
              <motion.span
                key={index}
                whileHover={{
                  scale: 1.08,
                  y: -4,
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="px-5 py-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 hover:bg-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/10 transition duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default AboutSection;