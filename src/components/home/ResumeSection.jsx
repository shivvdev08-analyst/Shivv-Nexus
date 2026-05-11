import { motion } from "framer-motion";

function ResumeSection() {

  const timeline = [
    {
      year: "2025 - Present",
      title: "Data Science Trainee",
      place: "Datamites, Pune",
      description:
        "Learning Machine Learning, Deep Learning, NLP, and AI systems.",
    },
    {
      year: "2024 - Present",
      title: "Master of Computer Applications (MCA)",
      place: "Pursuing MCA",
      description:
        "Focused on software development, AI technologies, and scalable applications.",
    },
    {
      year: "2025",
      title: "AI & ML Projects",
      place: "Independent Projects",
      description:
        "Built SafeGen AI, AlertX, Jarvis Assistant, and modern AI solutions.",
    },
  ];

  return (
    <section className="py-32 px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-0 top-0 w-[350px] h-[350px] bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >

          <p className="text-cyan-400 uppercase tracking-[6px] mb-4">
            Resume
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Experience &
            <span className="text-cyan-400"> Education</span>
          </h2>

        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-cyan-400/20 pl-10 space-y-16">

          {timeline.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >

              {/* Dot */}
              <div className="absolute -left-[49px] top-2 w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]"></div>

              {/* Card */}
              <div className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-8 hover:border-cyan-400/30 transition duration-500">

                <p className="text-cyan-400 text-sm mb-2">
                  {item.year}
                </p>

                <h3 className="text-2xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {item.place}
                </p>

                <p className="text-gray-300 leading-relaxed">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Resume Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >

          <a
            href="https://drive.google.com/uc?export=download&id=1oUCkRJnvKt9SWmQlEDUiNGGJMeWA0OLb"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-cyan-400 hover:bg-cyan-300 text-black px-10 py-4 rounded-2xl font-semibold text-lg transition duration-300 shadow-[0_0_25px_rgba(34,211,238,0.4)]">
              Download Resume
            </button>
          </a>

        </motion.div>

      </div>

    </section>
  );
}

export default ResumeSection;