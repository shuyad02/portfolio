import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaGithub, FaExternalLinkAlt, FaHashtag } from 'react-icons/fa';

export const Projects = () => {
  const { projects } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Helper to render customized visual CSS graphic instead of a broken dummy image
  const renderProjectGraphic = (projectId) => {
    switch (projectId) {
      case 'nexus':
        return (
          <div className="w-full h-48 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex flex-col justify-between p-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
            {/* Visual Abstract Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-indigo-500/20 blur-xl"></div>
            
            <div className="flex justify-between items-center z-10">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xxs font-bold uppercase tracking-wider text-white">
                Social Platform
              </span>
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/40"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-white/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
              </div>
            </div>

            <div className="z-10 text-left">
              <span className="font-mono text-3xl font-black text-white tracking-widest block drop-shadow-md">
                NEXUS
              </span>
              <span className="text-xs text-white/80 font-semibold mt-1 block">
                Connect. Engage. Share.
              </span>
            </div>
          </div>
        );
      case 'event-discovery':
        return (
          <div className="w-full h-48 bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 flex flex-col justify-between p-6 relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
            {/* Visual Abstract Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/10 blur-xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-teal-500/20 blur-xl"></div>

            <div className="flex justify-between items-center z-10">
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xxs font-bold uppercase tracking-wider text-white">
                Event Directory
              </span>
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/40"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-white/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
              </div>
            </div>

            <div className="z-10 text-left">
              <span className="font-mono text-3xl font-black text-white tracking-widest block drop-shadow-md">
                EVENTS
              </span>
              <span className="text-xs text-white/80 font-semibold mt-1 block">
                Explore. Host. Celebrate.
              </span>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-48 bg-zinc-700 flex items-center justify-center">
            <span className="text-white font-bold">Project Info</span>
          </div>
        );
    }
  };

  return (
    <section id="projects" className="relative py-20 z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-black tracking-tight text-zinc-900 dark:text-white"
          >
            My <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="rounded-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm shadow-lg dark:shadow-zinc-950/40 hover:shadow-xl hover:border-blue-500/35 dark:hover:border-blue-400/35 transition-all duration-300 group flex flex-col h-full"
            >
              {/* Graphic Banner */}
              <div className="overflow-hidden relative">
                {renderProjectGraphic(project.id)}
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-450 text-xs font-semibold mt-2 leading-relaxed">
                    {project.description}
                  </p>
                  {project.points && (
                    <ul className="list-disc pl-5 mt-4 space-y-1.5 text-zinc-650 dark:text-zinc-400 text-xs md:text-sm leading-relaxed">
                      {project.points.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-zinc-200/50 dark:border-zinc-800/60 bg-zinc-50 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-450 uppercase tracking-wider"
                      >
                        <FaHashtag className="w-1.5 h-1.5 mr-1 text-zinc-400" />
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl border border-zinc-250 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-350 font-semibold text-xs transition-colors duration-300"
                    >
                      <FaGithub />
                      <span>Source Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-300"
                    >
                      <span>Live Demo</span>
                      <FaExternalLinkAlt className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
