import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import HeroScene from './3d/HeroScene';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-pink/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 h-full">
        {/* Left Content */}
        <div className="flex flex-col space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center space-x-2"
          >
            <span className="px-3 py-1 text-xs font-mono uppercase tracking-widest text-brand-pink border border-brand-pink/20 rounded-full bg-brand-pink/5">
              v2.0 Now Available
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
          >
            Build The <br />
            <span className="text-gradient">Future</span> With <br />
            AI Bots.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg text-gray-400 max-w-lg leading-relaxed"
          >
            NexBot is the autonomous agent infrastructure for developers. 
            Design, deploy, and scale intelligent bot swarms in seconds, not months.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <button className="group relative px-8 py-4 bg-white text-black font-semibold rounded-lg overflow-hidden transition-all hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-white transition-colors">
                Start Building <ArrowRight size={18} />
              </span>
            </button>
            
            <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-all flex items-center gap-2 backdrop-blur-sm">
              <Play size={18} fill="currentColor" /> Watch Demo
            </button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1, duration: 1 }}
             className="pt-8 border-t border-white/10"
          >
            <p className="text-sm text-gray-500 mb-4">Trusted by innovators at</p>
            <div className="flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Simple SVG placeholders for logos */}
               <div className="h-6 w-20 bg-white/20 rounded" />
               <div className="h-6 w-20 bg-white/20 rounded" />
               <div className="h-6 w-20 bg-white/20 rounded" />
               <div className="h-6 w-20 bg-white/20 rounded" />
            </div>
          </motion.div>
        </div>

        {/* Right 3D Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-[500px] lg:h-full w-full relative"
        >
          <div className="absolute inset-0 bg-gradient-radial from-brand-purple/20 to-transparent opacity-30 blur-3xl" />
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-gray-600">Loading Experience...</div>}>
            <HeroScene />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;