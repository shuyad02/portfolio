import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaAward, FaCertificate, FaCode, FaUsers } from 'react-icons/fa';

// Helper to resolve timeline icon dynamically
const getTimelineIcon = (organization) => {
  if (organization.includes('Ministry') || organization.includes('Hackathon')) {
    return <FaUsers className="text-blue-500 w-4 h-4" />;
  }
  if (organization.includes('Udemy') || organization.includes('Meta') || organization.includes('Coursera') || organization.includes('Infosys')) {
    return <FaCertificate className="text-[#10B981] w-4 h-4" />;
  }
  if (organization.includes('Self') || organization.includes('LeetCode')) {
    return <FaCode className="text-[#F59E0B] w-4 h-4" />;
  }
  return <FaAward className="text-purple-500 w-4 h-4" />;
};

export const Experience = () => {
  const { achievements } = portfolioData;

  return (
    <section id="experience" className="relative py-20 z-10 transition-colors duration-300">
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
            Achievements & <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-zinc-200 dark:border-zinc-800 md:border-l-0 max-w-4xl mx-auto md:before:absolute md:before:inset-y-0 md:before:left-1/2 md:before:-ml-[0.5px] md:before:w-[1px] md:before:bg-zinc-200 md:dark:before:bg-zinc-800">
          
          {achievements.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div key={index} className="relative mb-12 pl-8 md:pl-0 md:flex md:justify-between md:items-center">
                
                {/* Timeline node */}
                <div className="absolute left-0 top-1.5 md:left-1/2 md:-translate-x-1/2 md:top-2 z-20 w-8 h-8 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shadow-md group">
                  {getTimelineIcon(item.organization)}
                </div>

                {/* Timeline content block */}
                <div className={`w-full md:w-[45%] ${isLeft ? 'md:mr-auto' : 'md:ml-auto md:order-2'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="p-6 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm shadow-md hover:border-blue-500/30 dark:hover:border-blue-400/30 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-blue-900/30">
                        {item.date}
                      </span>
                      <span className="text-xs text-zinc-400 dark:text-zinc-550 font-semibold font-mono">
                        {item.organization}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-zinc-900 dark:text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-zinc-600 dark:text-zinc-400 text-xs md:text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* Spacer to align left/right items cleanly on desktop */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
