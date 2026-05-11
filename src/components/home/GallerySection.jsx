import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function GallerySection() {

  const categories = [
    "All",
    "Certificates",
    "Projects",
    "Events",
    "Personal",
  ];

  const galleryItems = [
    {
      id: 1,
      category: "Certificates",
      title: "Data Science Certificate",
      image: "https://placehold.co/600x400/0f172a/22d3ee?text=Certificate",
    },

    {
      id: 2,
      category: "Projects",
      title: "SafeGen AI",
      image: "https://placehold.co/600x400/111827/22d3ee?text=SafeGen+AI",
    },

    {
      id: 3,
      category: "Events",
      title: "Hackathon Event",
      image: "https://placehold.co/600x400/1e293b/22d3ee?text=Hackathon",
    },

    {
      id: 4,
      category: "Personal",
      title: "Professional Photo",
      image: "https://placehold.co/600x400/0b1120/22d3ee?text=Shivam",
    },

    {
      id: 5,
      category: "Projects",
      title: "AlertX",
      image: "https://placehold.co/600x400/172554/22d3ee?text=AlertX",
    },

    {
      id: 6,
      category: "Certificates",
      title: "AI Workshop",
      image: "https://placehold.co/600x400/082f49/22d3ee?text=AI+Workshop",
    },
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="min-h-screen px-6 pt-36 pb-20 text-white relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16"
        >

          <p className="text-cyan-400 tracking-[8px] uppercase text-sm mb-6">
            Gallery
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Memories &{" "}
            <span className="text-cyan-400">
              Achievements
            </span>
          </h1>

        </motion.div>

        {/* CATEGORY BUTTONS */}
        <div className="flex flex-wrap gap-4 mb-14">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActiveCategory(category)}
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

        {/* GALLERY GRID */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >

          {filteredItems.map((item) => (

            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedImage(item)}
              className="group cursor-pointer relative overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/70 backdrop-blur-md hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-500"
            >

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* TITLE */}
              <div className="absolute bottom-6 left-6">

                <p className="text-cyan-400 text-sm mb-2">
                  {item.category}
                </p>

                <h2 className="text-2xl font-bold">
                  {item.title}
                </h2>

              </div>

            </motion.div>

          ))}

        </motion.div>

      </div>

      {/* MODAL */}
      <AnimatePresence>

        {selectedImage && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl z-[999] flex items-center justify-center p-6"
          >

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full bg-[#111827]/70 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl"
            >

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full max-h-[80vh] object-cover"
              />

              <div className="p-8">

                <p className="text-cyan-400 mb-3">
                  {selectedImage.category}
                </p>

                <h2 className="text-4xl font-bold">
                  {selectedImage.title}
                </h2>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}

export default GallerySection;