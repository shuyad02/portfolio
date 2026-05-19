import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useActiveSection } from './hooks/useActiveSection';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingBlobs from './components/FloatingBlobs';

// Page Sections
import Hero from './pages/Hero';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const activeSection = useActiveSection([
    'home',
    'about',
    'skills',
    'projects',
    'experience',
    'contact'
  ]);

  // Simulate loading animation for 1.5s
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-zinc-950"
          >
            {/* Custom Premium Loader */}
            <div className="relative flex items-center justify-center">
              {/* Outer spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border-2 border-zinc-800 border-t-blue-500"
              />
              
              {/* Inner glowing core */}
              <div className="absolute font-display font-black text-sm text-white tracking-widest bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
                LY
              </div>
            </div>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 text-xs font-mono text-zinc-500 uppercase tracking-widest"
            >
              Loading Portfolio...
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen relative flex flex-col justify-between bg-white text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300 overflow-x-hidden font-display"
          >
            {/* Background floating glows */}
            <FloatingBlobs />

            {/* Header */}
            <Navbar activeSection={activeSection} />

            {/* Main Sections */}
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <Hero />
              <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800/40 w-full"></div>
              <About />
              <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800/40 w-full"></div>
              <Skills />
              <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800/40 w-full"></div>
              <Projects />
              <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800/40 w-full"></div>
              <Experience />
              <div className="h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-zinc-800/40 w-full"></div>
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
