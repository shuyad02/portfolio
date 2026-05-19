import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

export const About = () => {
  const { about, personalInfo } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="relative py-20 z-10 transition-colors duration-300">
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
            About <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-3">Professional Summary</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                {about.intro}
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-3">Career Objective</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                {about.objective}
              </p>
            </motion.div>

            {about.qualifications && (
              <motion.div
                variants={itemVariants}
                className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm"
              >
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-3">Key Strengths & Qualifications</h3>
                <ul className="list-disc pl-5 space-y-2 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                  {about.qualifications.map((qual, idx) => (
                    <li key={idx}>{qual}</li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Stats Row Grid */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2"
            >
              {personalInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 bg-white/60 dark:bg-zinc-950/60 text-center hover:shadow-lg dark:hover:shadow-zinc-950/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="text-xl md:text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                    {stat.value}
                  </div>
                  <div className="text-xxs md:text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Education Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-4 pl-2 border-l-4 border-blue-600 dark:border-blue-400">
              Education
            </h3>

            <div className="space-y-6">
              {about.education.map((edu, index) => (
                <div
                  key={index}
                  className="relative p-6 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 text-zinc-900 dark:text-white text-5xl transition-opacity duration-300">
                    <FaGraduationCap />
                  </div>

                  <div className="flex items-center space-x-2 text-xs font-semibold text-blue-600 dark:text-blue-400 mb-2">
                    <FaCalendarAlt />
                    <span>{edu.duration}</span>
                  </div>

                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm md:text-base leading-snug">
                    {edu.degree}
                  </h4>

                  <p className="text-zinc-600 dark:text-zinc-400 text-xs md:text-sm mt-1">
                    {edu.institution}
                  </p>

                  <div className="mt-3 inline-block px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200/50 dark:border-zinc-800/50 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                    {edu.score}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
