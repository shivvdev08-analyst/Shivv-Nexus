import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  FolderKanban,
  Image,
  Trash2,
  Plus,
  Upload,
  Code2,
  Globe,
  Pencil,
  Star,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

function Admin() {

  /* =========================
      ACTIVE TAB
  ========================== */

  const [activeTab, setActiveTab] =
    useState("dashboard");

  /* =========================
      EDIT MODE
  ========================== */

  const [editIndex, setEditIndex] =
    useState(null);

  /* =========================
      CATEGORY OPTIONS
  ========================== */

  const projectCategories = [
    "All",
    "Web Development",
    "Machine Learning",
    "Artificial Intelligence",
    "Data Science",
    "Full Stack",
  ];

  const visibilityOptions = [
    "Featured",
    "Secondary",
    "Normal",
  ];

  const galleryCategories = [
    "Hackathon",
    "Certificates",
    "Events",
    "Achievements",
    "Projects",
    "Memories",
  ];

  /* =========================
      PROJECT STATES
  ========================== */

  const [projects, setProjects] =
    useState(() => {

      const savedProjects =
        localStorage.getItem(
          "admin-projects"
        );

      return savedProjects
        ? JSON.parse(savedProjects)
        : [];
    });

  const [projectTitle, setProjectTitle] =
    useState("");

  const [projectCategory, setProjectCategory] =
    useState(
      "Artificial Intelligence"
    );

  const [
    projectVisibility,
    setProjectVisibility,
  ] = useState("Normal");

  const [
    projectDescription,
    setProjectDescription,
  ] = useState("");

  const [
    projectTechStack,
    setProjectTechStack,
  ] = useState("");

  const [projectGithub, setProjectGithub] =
    useState("");

  const [
    projectLiveDemo,
    setProjectLiveDemo,
  ] = useState("");

  const [projectImage, setProjectImage] =
    useState("");

  /* =========================
      GALLERY STATES
  ========================== */

  const [gallery, setGallery] =
    useState(() => {

      const savedGallery =
        localStorage.getItem(
          "admin-gallery"
        );

      return savedGallery
        ? JSON.parse(savedGallery)
        : [];
    });

  const [galleryTitle, setGalleryTitle] =
    useState("");

  const [
    galleryCategory,
    setGalleryCategory,
  ] = useState("Projects");

  const [galleryImage, setGalleryImage] =
    useState("");

  /* =========================
      LOCAL STORAGE
  ========================== */

  useEffect(() => {

    localStorage.setItem(
      "admin-projects",
      JSON.stringify(projects)
    );

  }, [projects]);

  useEffect(() => {

    localStorage.setItem(
      "admin-gallery",
      JSON.stringify(gallery)
    );

  }, [gallery]);

  /* =========================
      IMAGE UPLOAD
  ========================== */

  const handleProjectImageUpload = (
    e
  ) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProjectImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleGalleryImageUpload = (
    e
  ) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setGalleryImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  /* =========================
      RESET FORM
  ========================== */

  const resetForm = () => {

    setProjectTitle("");
    setProjectCategory(
      "Artificial Intelligence"
    );
    setProjectVisibility("Normal");
    setProjectDescription("");
    setProjectTechStack("");
    setProjectGithub("");
    setProjectLiveDemo("");
    setProjectImage("");
    setEditIndex(null);
  };

  /* =========================
      ADD PROJECT
  ========================== */

  const addProject = () => {

    if (
      !projectTitle.trim() ||
      !projectDescription.trim()
    ) {

      alert(
        "Please fill all required fields"
      );

      return;
    }

    const newProject = {

      id: Date.now(),

      title: projectTitle,

      category: projectCategory,

      visibility:
        projectVisibility,

      description:
        projectDescription,

      techStack:
        projectTechStack,

      github: projectGithub,

      liveDemo:
        projectLiveDemo,

      image:
        projectImage ||
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    };

    setProjects((prev) => [
      ...prev,
      newProject,
    ]);

    resetForm();

    alert(
      "Project Added Successfully 🚀"
    );
  };

  /* =========================
      EDIT PROJECT
  ========================== */

  const editProject = (index) => {

    const project = projects[index];

    setProjectTitle(project.title);

    setProjectCategory(
      project.category
    );

    setProjectVisibility(
      project.visibility
    );

    setProjectDescription(
      project.description
    );

    setProjectTechStack(
      project.techStack
    );

    setProjectGithub(
      project.github
    );

    setProjectLiveDemo(
      project.liveDemo
    );

    setProjectImage(
      project.image
    );

    setEditIndex(index);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =========================
      UPDATE PROJECT
  ========================== */

  const updateProject = () => {

    const updatedProjects = [
      ...projects,
    ];

    updatedProjects[editIndex] = {

      ...updatedProjects[
        editIndex
      ],

      title: projectTitle,

      category:
        projectCategory,

      visibility:
        projectVisibility,

      description:
        projectDescription,

      techStack:
        projectTechStack,

      github:
        projectGithub,

      liveDemo:
        projectLiveDemo,

      image: projectImage,
    };

    setProjects(updatedProjects);

    resetForm();

    alert(
      "Project Updated Successfully 🚀"
    );
  };

  /* =========================
      DELETE PROJECT
  ========================== */

  const deleteProject = (
    index
  ) => {

    const updatedProjects =
      projects.filter(
        (_, i) => i !== index
      );

    setProjects(updatedProjects);
  };

  /* =========================
      ADD GALLERY
  ========================== */

  const addGallery = () => {

    if (
      !galleryTitle.trim() ||
      !galleryImage
    ) {

      alert(
        "Please add gallery title & image"
      );

      return;
    }

    const newGallery = {

      id: Date.now(),

      title: galleryTitle,

      category:
        galleryCategory,

      image: galleryImage,
    };

    setGallery((prev) => [
      ...prev,
      newGallery,
    ]);

    setGalleryTitle("");
    setGalleryImage("");

    alert(
      "Gallery Image Added 🚀"
    );
  };

  /* =========================
      DELETE GALLERY
  ========================== */

  const deleteGallery = (
    index
  ) => {

    const updatedGallery =
      gallery.filter(
        (_, i) => i !== index
      );

    setGallery(updatedGallery);
  };

  return (

    <section className="min-h-screen bg-[#050816] text-white flex">

      {/* SIDEBAR */}
      <div className="hidden md:flex flex-col w-[280px] bg-[#111827]/70 border-r border-white/10 p-8 backdrop-blur-xl">

        <h1 className="text-3xl font-bold mb-16">
          SHIVV ADMIN
        </h1>

        <div className="space-y-4">

          {/* DASHBOARD */}
          <button
            onClick={() =>
              setActiveTab(
                "dashboard"
              )
            }
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

            ${
              activeTab ===
              "dashboard"
                ? "bg-cyan-400/10 border border-cyan-400 text-cyan-400"
                : "text-gray-300 hover:bg-white/5"
            }`}
          >

            <LayoutDashboard />

            Dashboard

          </button>

          {/* PROJECTS */}
          <button
            onClick={() =>
              setActiveTab(
                "projects"
              )
            }
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

            ${
              activeTab ===
              "projects"
                ? "bg-cyan-400/10 border border-cyan-400 text-cyan-400"
                : "text-gray-300 hover:bg-white/5"
            }`}
          >

            <FolderKanban />

            Projects

          </button>

          {/* GALLERY */}
          <button
            onClick={() =>
              setActiveTab(
                "gallery"
              )
            }
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300

            ${
              activeTab ===
              "gallery"
                ? "bg-cyan-400/10 border border-cyan-400 text-cyan-400"
                : "text-gray-300 hover:bg-white/5"
            }`}
          >

            <Image />

            Gallery

          </button>

        </div>

      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">

        <AnimatePresence mode="wait">

          {/* DASHBOARD */}
          {activeTab ===
            "dashboard" && (

            <motion.div
              key="dashboard"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
            >

              <div className="grid md:grid-cols-3 gap-6 mb-10">

                <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8">

                  <p className="text-gray-400 mb-3">
                    Total Projects
                  </p>

                  <h2 className="text-5xl font-bold text-cyan-400">
                    {projects.length}
                  </h2>

                </div>

                <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8">

                  <p className="text-gray-400 mb-3">
                    Featured
                    Projects
                  </p>

                  <h2 className="text-5xl font-bold text-cyan-400">

                    {
                      projects.filter(
                        (
                          project
                        ) =>
                          project.visibility ===
                          "Featured"
                      ).length
                    }

                  </h2>

                </div>

                <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8">

                  <p className="text-gray-400 mb-3">
                    Gallery Images
                  </p>

                  <h2 className="text-5xl font-bold text-cyan-400">
                    {gallery.length}
                  </h2>

                </div>

              </div>

              {/* RECENT PROJECTS */}
              <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8">

                <div className="flex items-center justify-between mb-8">

                  <h2 className="text-3xl font-bold">
                    Recent Projects
                  </h2>

                  <span className="text-cyan-400">
                    {
                      projects.length
                    }{" "}
                    Total
                  </span>

                </div>

                <div className="space-y-5">

                  {projects
                    .slice(-3)
                    .reverse()
                    .map(
                      (
                        project
                      ) => (

                        <div
                          key={
                            project.id
                          }
                          className="flex items-center gap-5 bg-[#0b1220] border border-white/10 rounded-3xl p-5"
                        >

                          <img
                            src={
                              project.image
                            }
                            alt={
                              project.title
                            }
                            className="w-[120px] h-[80px] rounded-2xl object-cover"
                          />

                          <div>

                            <h3 className="text-2xl font-bold">
                              {
                                project.title
                              }
                            </h3>

                            <p className="text-gray-400">
                              {
                                project.category
                              }
                            </p>

                          </div>

                        </div>

                      )
                    )}

                </div>

              </div>

            </motion.div>

          )}

          {/* PROJECTS TAB */}
          {activeTab ===
            "projects" && (

            <motion.div
              key="projects"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
            >

              {/* FORM */}
              <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8 mb-10">

                <h2 className="text-4xl font-bold mb-10">

                  {editIndex !==
                  null
                    ? "Update Project"
                    : "Add New Project"}

                </h2>

                <div className="grid gap-5">

                  <input
                    type="text"
                    placeholder="Project Title"
                    value={
                      projectTitle
                    }
                    onChange={(e) =>
                      setProjectTitle(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-white/10 rounded-2xl px-5 py-4 outline-none"
                  />

                  <select
                    value={
                      projectCategory
                    }
                    onChange={(e) =>
                      setProjectCategory(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-white/10 rounded-2xl px-5 py-4 outline-none"
                  >

                    {projectCategories.map(
                      (
                        category,
                        index
                      ) => (

                        <option
                          key={
                            index
                          }
                          value={
                            category
                          }
                        >
                          {
                            category
                          }
                        </option>

                      )
                    )}

                  </select>

                  <select
                    value={
                      projectVisibility
                    }
                    onChange={(e) =>
                      setProjectVisibility(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-cyan-400/30 rounded-2xl px-5 py-4 outline-none"
                  >

                    {visibilityOptions.map(
                      (
                        option,
                        index
                      ) => (

                        <option
                          key={
                            index
                          }
                          value={
                            option
                          }
                        >
                          {
                            option
                          }
                        </option>

                      )
                    )}

                  </select>

                  <textarea
                    rows="5"
                    placeholder="Project Description"
                    value={
                      projectDescription
                    }
                    onChange={(e) =>
                      setProjectDescription(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
                  />

                  <input
                    type="text"
                    placeholder="Tech Stack"
                    value={
                      projectTechStack
                    }
                    onChange={(e) =>
                      setProjectTechStack(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-white/10 rounded-2xl px-5 py-4 outline-none"
                  />

                  {/* GITHUB */}
                  <div className="relative">

                    <Code2 className="absolute top-5 left-5 text-cyan-400" />

                    <input
                      type="text"
                      placeholder="GitHub Link"
                      value={
                        projectGithub
                      }
                      onChange={(e) =>
                        setProjectGithub(
                          e.target
                            .value
                        )
                      }
                      className="w-full bg-[#0b1220] border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none"
                    />

                  </div>

                  {/* DEMO */}
                  <div className="relative">

                    <Globe className="absolute top-5 left-5 text-cyan-400" />

                    <input
                      type="text"
                      placeholder="Live Demo Link"
                      value={
                        projectLiveDemo
                      }
                      onChange={(e) =>
                        setProjectLiveDemo(
                          e.target
                            .value
                        )
                      }
                      className="w-full bg-[#0b1220] border border-white/10 rounded-2xl pl-14 pr-5 py-4 outline-none"
                    />

                  </div>

                  {/* IMAGE */}
                  <label className="bg-[#0b1220] border border-dashed border-cyan-400 rounded-2xl px-5 py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-[#111827] transition">

                    <Upload className="text-cyan-400 mb-3" />

                    <span>
                      Upload Project
                      Thumbnail
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={
                        handleProjectImageUpload
                      }
                      className="hidden"
                    />

                  </label>

                  {projectImage && (

                    <img
                      src={
                        projectImage
                      }
                      alt="Preview"
                      className="w-full h-[300px] object-cover rounded-3xl border border-white/10"
                    />

                  )}

                  {/* BUTTON */}
                  <button
                    onClick={
                      editIndex !==
                      null
                        ? updateProject
                        : addProject
                    }
                    className="bg-cyan-400 text-black rounded-2xl py-5 font-bold hover:scale-[1.01] transition"
                  >

                    {editIndex !==
                    null
                      ? "Update Project"
                      : "Add Project"}

                  </button>

                </div>

              </div>

              {/* EXISTING PROJECTS */}
              <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8">

                <div className="flex items-center justify-between mb-10">

                  <h2 className="text-3xl font-bold">
                    Existing
                    Projects
                  </h2>

                  <span className="text-cyan-400">
                    {
                      projects.length
                    }{" "}
                    Total
                  </span>

                </div>

                <div className="space-y-5">

                  {projects.map(
                    (
                      project,
                      index
                    ) => (

                      <div
                        key={
                          project.id
                        }
                        className={`flex flex-col lg:flex-row gap-5 justify-between items-start lg:items-center bg-[#0b1220] border rounded-3xl p-5

                        ${
                          project.visibility ===
                          "Featured"
                            ? "border-cyan-400"
                            : "border-white/10"
                        }`}
                      >

                        {/* LEFT */}
                        <div className="flex gap-5 items-center flex-1">

                          <img
                            src={
                              project.image
                            }
                            alt={
                              project.title
                            }
                            className="w-[120px] h-[80px] rounded-2xl object-cover"
                          />

                          <div>

                            <div className="flex items-center gap-3 flex-wrap">

                              <h3 className="text-2xl font-bold">
                                {
                                  project.title
                                }
                              </h3>

                              <span className="text-xs px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300">

                                {
                                  project.visibility
                                }

                              </span>

                            </div>

                            <p className="text-gray-400 mt-1">
                              {
                                project.category
                              }
                            </p>

                            <p className="text-gray-500 text-sm mt-1 max-w-[500px] line-clamp-2">
                              {
                                project.description
                              }
                            </p>

                          </div>

                        </div>

                        {/* RIGHT */}
                        <div className="flex gap-3 flex-wrap">

                          <button
                            onClick={() =>
                              editProject(
                                index
                              )
                            }
                            className="px-5 py-3 rounded-2xl bg-cyan-400 text-black font-semibold hover:scale-105 transition flex items-center gap-2"
                          >

                            <Pencil size={18} />

                            Edit

                          </button>

                          <button
                            onClick={() =>
                              deleteProject(
                                index
                              )
                            }
                            className="px-5 py-3 rounded-2xl border border-red-500 text-red-400 hover:bg-red-500/10 transition flex items-center gap-2"
                          >

                            <Trash2 size={18} />

                            Delete

                          </button>

                        </div>

                      </div>

                    )
                  )}

                </div>

              </div>

            </motion.div>

          )}

          {/* GALLERY TAB */}
          {activeTab ===
            "gallery" && (

            <motion.div
              key="gallery"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -20,
              }}
            >

              <div className="bg-[#111827]/70 border border-white/10 rounded-3xl p-8">

                <h2 className="text-4xl font-bold mb-10">
                  Gallery
                  Management
                </h2>

                <div className="grid gap-5">

                  <input
                    type="text"
                    placeholder="Image Title"
                    value={
                      galleryTitle
                    }
                    onChange={(e) =>
                      setGalleryTitle(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-white/10 rounded-2xl px-5 py-4 outline-none"
                  />

                  <select
                    value={
                      galleryCategory
                    }
                    onChange={(e) =>
                      setGalleryCategory(
                        e.target
                          .value
                      )
                    }
                    className="bg-[#0b1220] border border-white/10 rounded-2xl px-5 py-4 outline-none"
                  >

                    {galleryCategories.map(
                      (
                        category,
                        index
                      ) => (

                        <option
                          key={
                            index
                          }
                          value={
                            category
                          }
                        >
                          {
                            category
                          }
                        </option>

                      )
                    )}

                  </select>

                  {/* IMAGE */}
                  <label className="bg-[#0b1220] border border-dashed border-cyan-400 rounded-2xl px-5 py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-[#111827] transition">

                    <Upload className="text-cyan-400 mb-3" />

                    <span>
                      Upload Gallery
                      Image
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={
                        handleGalleryImageUpload
                      }
                      className="hidden"
                    />

                  </label>

                  {galleryImage && (

                    <img
                      src={
                        galleryImage
                      }
                      alt="Preview"
                      className="w-full h-[300px] object-cover rounded-3xl border border-white/10"
                    />

                  )}

                  {/* BUTTON */}
                  <button
                    onClick={
                      addGallery
                    }
                    className="bg-cyan-400 text-black rounded-2xl py-5 font-bold hover:scale-[1.01] transition"
                  >

                    Add Gallery
                    Image

                  </button>

                </div>

                {/* GALLERY LIST */}
                <div className="mt-10 space-y-5">

                  {gallery.map(
                    (
                      item,
                      index
                    ) => (

                      <div
                        key={item.id}
                        className="flex items-center justify-between bg-[#0b1220] border border-white/10 rounded-3xl p-5"
                      >

                        <div className="flex items-center gap-5">

                          <img
                            src={
                              item.image
                            }
                            alt={
                              item.title
                            }
                            className="w-[120px] h-[80px] rounded-2xl object-cover"
                          />

                          <div>

                            <h3 className="text-2xl font-bold">
                              {
                                item.title
                              }
                            </h3>

                            <p className="text-gray-400">
                              {
                                item.category
                              }
                            </p>

                          </div>

                        </div>

                        <button
                          onClick={() =>
                            deleteGallery(
                              index
                            )
                          }
                          className="px-5 py-3 rounded-2xl border border-red-500 text-red-400 hover:bg-red-500/10 transition flex items-center gap-2"
                        >

                          <Trash2 size={18} />

                          Delete

                        </button>

                      </div>

                    )
                  )}

                </div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

    </section>
  );
}

export default Admin;