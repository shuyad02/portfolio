import React from 'react';
import { motion } from 'framer-motion';

export const FloatingBlobs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob 1 */}
      <motion.div
        className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500 opacity-20 dark:opacity-10 blur-3xl"
        initial={{ x: -100, y: -100, scale: 1 }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, 80, 120, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ top: "10%", left: "5%" }}
      />

      {/* Blob 2 */}
      <motion.div
        className="absolute w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full bg-gradient-to-tr from-purple-400 to-pink-500 opacity-20 dark:opacity-10 blur-3xl"
        initial={{ x: 100, y: 100, scale: 1 }}
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 150, -60, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ bottom: "15%", right: "5%" }}
      />

      {/* Blob 3 */}
      <motion.div
        className="absolute w-[200px] md:w-[350px] h-[200px] md:h-[350px] rounded-full bg-gradient-to-tr from-emerald-300 to-teal-500 opacity-15 dark:opacity-5 blur-3xl"
        animate={{
          x: [0, 50, -80, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.15, 0.85, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ top: "50%", left: "40%" }}
      />
    </div>
  );
};

export default FloatingBlobs;
