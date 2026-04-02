import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with parallax-like overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale scale-110"
        style={{ backgroundImage: 'url("/images/hero-bg.png")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-primary font-bold uppercase tracking-[0.5em] text-sm mb-4 block">
            The Elite Physical Standard
          </span>
          <h1 className="text-6xl md:text-9xl font-black font-heading leading-tight mb-8 reveal-text">
            FORGE <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '1px white' }}>YOUR</span> <br />
            LEGACY
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto uppercase tracking-wide">
            High-performance engineering meets world-class strength. <br />
            No excuses. Only results.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Start Training
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
            >
              View Classes
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-white/5 md:block hidden" />
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-white/5 md:block hidden" />
    </section>
  );
};

export default Hero;
