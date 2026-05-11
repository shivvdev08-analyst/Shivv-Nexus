import Navbar from "../components/common/Navbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="bg-[#050816] min-h-screen text-white">

      <Navbar />

      <main className="pt-32 px-6">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 mt-20 py-8 text-center text-gray-400">
        © 2026 SHIVV NEXUS. All rights reserved.
      </footer>

    </div>
  );
}

export default MainLayout;