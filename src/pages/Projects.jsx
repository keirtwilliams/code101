import React from "react";
import Pic2 from "../assets/pic2.png";
import Pic3 from "../assets/pic3.png";
import Pic1 from "../assets/pic1.png";
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "BRANDING",
      description:
        "Enhancing my UI interms of branding",
      image: Pic2,
      link: "",
      tech: ["Figma"],
    },
    {
      title: "MyWay",
      description:
        "IT career path",
      image: Pic3,
      link: "",
      tech: ["React","Express.js","Supabase"],
    },
    {
      title: "Davoice ",
      description:
        "Voice it out!",
      image: Pic1,
      link: "",
      tech: ["React", "Express.js","MongoDB","Node.js"],
    },
  ];

  return (
    <section className="py-16 px-4 bg-orange-50">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl text-stone-800 mb-6 font-black"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        <motion.p
          className="mb-10 text-zinc-600 leading-relaxed max-w-2xl mx-auto text-base font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          A showcase of the websites I built focusing on clean UI, responsiveness, and a smooth user experience.
        </motion.p>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border cursor-pointer hover:shadow-xl transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              
              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold text-stone-800 mb-2">
                  {project.title}
                </h3>

                <p className="text-zinc-600 text-sm mb-4 font-medium">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span key={i} className="bg-rose-200 text-rose-800 px-2 py-1 rounded-full text-xs">
                      {t}
                    </span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-rose-300 text-stone-800 px-4 py-2 border border-stone-800 rounded-sm text-sm font-semibold hover:bg-rose-400 transition"
                  >
                    View Project
                  </a>
                ) : (
                  <span className="inline-block bg-gray-300 text-gray-700 px-4 py-2 rounded-sm text-sm font-semibold cursor-not-allowed">
                    Coming Soon
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
