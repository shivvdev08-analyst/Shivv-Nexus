import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import Gallery from "../pages/Gallery";
import Resume from "../pages/Resume";
import Contact from "../pages/Contact";
import ProjectDetails from "../pages/ProjectDetails";

import Admin from "../pages/Admin";

function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        {/* MAIN WEBSITE */}
        <Route path="/" element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route path="about" element={<About />} />

          <Route path="projects" element={<Projects />} />

          <Route path="gallery" element={<Gallery />} />

          <Route path="resume" element={<Resume />} />

          <Route path="contact" element={<Contact />} />

          <Route
            path="project/:id"
            element={<ProjectDetails />}
          />

        </Route>

        {/* ADMIN PANEL */}
        <Route path="/admin" element={<Admin />} />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;