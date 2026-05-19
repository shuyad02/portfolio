import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa';

// Reusable typing animation component
const TypingAnimation = ({ phrases }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  // Typing state machine
  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, phrases]);

  return (
    <span className="font-mono text-blue-600 dark:text-blue-400">
      {`${phrases[index].substring(0, subIndex)}`}
      <span className={`${blink ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}>|</span>
    </span>
  );
};

export const Hero = () => {
  const { personalInfo, heroPhrases } = portfolioData;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-blue-200/50 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse"></span>
            <span>Available for Internships & Projects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight leading-tight text-zinc-900 dark:text-white">
            Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">{personalInfo.name}</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold text-zinc-700 dark:text-zinc-300">
            I am a <TypingAnimation phrases={heroPhrases} />
          </h2>

          <p className="text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto lg:mx-0 text-base md:text-lg leading-relaxed">
            {personalInfo.tagline}
          </p>

          {/* Socials & Stats Row */}
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Get in Touch
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 rounded-xl font-bold border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              View Work
            </button>
            <a
              href={personalInfo.resumeUrl}
              download
              className="flex items-center space-x-2 px-6 py-3 rounded-xl font-bold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Resume</span>
              <FaDownload className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Social Handles */}
          <div className="flex justify-center lg:justify-start space-x-4 pt-2">
            {personalInfo.socials.github && (
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-400 bg-white/80 dark:bg-zinc-900/80 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-all duration-300"
              >
                <FaGithub className="w-5 h-5" />
              </a>
            )}
            {personalInfo.socials.linkedin && (
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 dark:hover:border-blue-400 bg-white/80 dark:bg-zinc-900/80 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-600 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-all duration-300"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Glassmorphic Code Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Card Frame */}
          <div className="w-full max-w-lg rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md shadow-2xl p-6 relative overflow-hidden transition-all duration-300">
            {/* Top Bar controls */}
            <div className="flex items-center space-x-2 border-b border-zinc-200/50 dark:border-zinc-800/50 pb-4 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="flex-1 text-center font-mono text-xs text-zinc-400">developer.json</div>
            </div>

            {/* Code Body */}
            <pre className="font-mono text-xs md:text-sm text-zinc-800 dark:text-zinc-200 overflow-x-auto leading-relaxed whitespace-pre">
              <code>
                <span className="text-pink-500 dark:text-pink-400">const</span> developer = &#123;<br />
                &nbsp;&nbsp;name: <span className="text-emerald-600 dark:text-emerald-400">"Shubhash Yadav"</span>,<br />
                &nbsp;&nbsp;role: <span className="text-emerald-600 dark:text-emerald-400">"Front-End Developer"</span>,<br />
                &nbsp;&nbsp;focus: <span className="text-emerald-600 dark:text-emerald-400">"Modern UI Development"</span>,<br />
                &nbsp;&nbsp;techStack: [<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-600 dark:text-blue-400">"React.js"</span>, <span className="text-blue-600 dark:text-blue-400">"Tailwind CSS"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-600 dark:text-blue-400">"JavaScript"</span>, <span className="text-blue-600 dark:text-blue-400">"Python"</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-600 dark:text-blue-400">"MySQL"</span>, <span className="text-blue-600 dark:text-blue-400">"Git"</span><br />
                &nbsp;&nbsp;],<br />
                &nbsp;&nbsp;passionateCoder: <span className="text-indigo-600 dark:text-indigo-400">true</span>,<br />
                &nbsp;&nbsp;responsiveDesign: <span className="text-indigo-600 dark:text-indigo-400">true</span><br />
                &#125;;
              </code>
            </pre>

            {/* Glowing Corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
          </div>

          {/* Underlay glow */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-20 blur-xl z-[-1] pointer-events-none"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
