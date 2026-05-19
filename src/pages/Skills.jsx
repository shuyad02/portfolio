import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaServer,
  FaLaptopCode,
  FaCode,
  FaPython,
  FaBootstrap
} from 'react-icons/fa';

// Helper to resolve icon component dynamically
const getSkillIcon = (iconName) => {
  switch (iconName) {
    case 'React':
      return <FaReact className="text-[#61DAFB] w-6 h-6" />;
    case 'JS':
      return <FaJs className="text-[#F7DF1E] w-6 h-6 animate-pulse" />;
    case 'Tailwind':
      return <FaCss3Alt className="text-[#38BDF8] w-6 h-6" />;
    case 'HTML':
      return <FaHtml5 className="text-[#E34F26] w-6 h-6" />;
    case 'Bootstrap':
      return <FaBootstrap className="text-[#7952B3] w-6 h-6" />;
    case 'Python':
      return <FaPython className="text-[#3776AB] w-6 h-6" />;
    case 'Java':
      return <FaCode className="text-[#007396] w-6 h-6" />;
    case 'MySQL':
      return <FaDatabase className="text-[#4479A1] w-6 h-6" />;
    case 'API':
      return <FaServer className="text-[#47A248] w-6 h-6" />;
    case 'Git':
      return <FaGitAlt className="text-[#F05032] w-6 h-6" />;
    case 'VSCode':
      return <FaLaptopCode className="text-[#007ACC] w-6 h-6" />;
    case 'IntelliJ':
      return <FaLaptopCode className="text-[#FE315D] w-6 h-6" />;
    case 'Vite':
      return <FaLaptopCode className="text-[#646CFF] w-6 h-6" />;
    default:
      return <FaLaptopCode className="text-blue-500 w-6 h-6" />;
  }
};

export const Skills = () => {
  const { skills } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const renderSkillGroup = (title, skillList) => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-zinc-950 dark:text-white pl-3 border-l-4 border-blue-600 dark:border-blue-400">
        {title}
      </h3>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {skillList.map((skill, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-4 rounded-xl border border-zinc-200/50 dark:border-zinc-800/55 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm hover:shadow-md dark:hover:shadow-zinc-950/40 hover:border-blue-500/30 dark:hover:border-blue-400/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-850 group-hover:scale-110 transition-transform duration-300">
                  {getSkillIcon(skill.icon)}
                </div>
                <span className="font-bold text-zinc-800 dark:text-zinc-200 text-sm md:text-base">
                  {skill.name}
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                {skill.level}%
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <section id="skills" className="relative py-20 z-10 transition-colors duration-300">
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
            My <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {renderSkillGroup("Frontend Development", skills.frontend)}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-6">
            {renderSkillGroup("Backend Development", skills.backend)}
            {renderSkillGroup("Tools & Technologies", skills.tools)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
