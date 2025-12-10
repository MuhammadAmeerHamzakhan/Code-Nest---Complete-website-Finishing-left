import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ====== PROJECT DATA (You will replace images later) ======
const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web",
    description:
      "A high-performing e-commerce solution with advanced filtering, cart logic, and admin management.",
    image: "", // you will add real screenshot
  },
  {
    id: 2,
    title: "Mobile Banking App",
    category: "Mobile",
    description:
      "A secure and modern mobile banking experience built with clean UI principles.",
    image: "",
  },
  {
    id: 3,
    title: "SaaS Admin Dashboard",
    category: "SaaS",
    description:
      "Analytics, subscription management, and automation tools for SaaS companies.",
    image: "",
  },
  {
    id: 4,
    title: "Brand Website UI/UX",
    category: "UI/UX",
    description:
      "A complete redesign of a brand’s digital identity with a focus on minimal UI.",
    image: "",
  },
];

// ====== FILTER TABS ======
const tabs = ["All", "Web", "Mobile", "UI/UX", "SaaS"];

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <div className="w-full bg-white pt-32 pb-24">
      {/* TOP HEADING */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto text-center px-6"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
          Our Portfolio
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
          Explore some of our best work — crafted with precision and creative
          engineering.
        </p>
      </motion.div>

      {/* FILTER TABS */}
      <div className="flex justify-center gap-4 mt-12 flex-wrap px-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium border transition-all ${
              activeTab === tab
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* PROJECT GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 px-6">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group bg-gray-50 rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transform transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* IMAGE PLACEHOLDER */}
              <div className="w-full h-44 bg-white border rounded-2xl flex items-center justify-center text-gray-400 text-sm">
                Add Screenshot
              </div>

              <h3 className="text-xl font-semibold mt-6 text-gray-900">
                {project.title}
              </h3>

              <p className="text-blue-600 font-medium mt-1">
                {project.category}
              </p>

              <div className="mt-4 h-1 w-0 bg-blue-600 group-hover:w-full transition-all duration-300"></div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* CASE STUDY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-xl"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedProject.title}
              </h2>

              <p className="text-blue-600 font-medium mt-1">
                {selectedProject.category}
              </p>

              <p className="text-gray-600 mt-4 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="w-full h-52 bg-gray-100 border rounded-xl mt-6 flex items-center justify-center text-gray-400">
                Add Screenshot Here
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="mt-8 px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
