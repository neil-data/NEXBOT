import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Intro: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <div ref={containerRef} className="h-screen w-full bg-black relative flex flex-col items-center justify-center overflow-hidden z-30">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/20 blur-[150px] rounded-full pointer-events-none" />

        <motion.div 
            style={{ y, opacity, scale }}
            className="relative z-10 flex flex-col items-center text-center px-4"
        >
            <motion.h1 
                initial={{ filter: "blur(30px)", opacity: 0, scale: 1.2 }}
                animate={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                className="text-[15vw] md:text-[180px] font-bold tracking-tighter leading-none text-white mix-blend-difference"
            >
                NEXBOT
            </motion.h1>
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1 }}
                className="mt-6 md:mt-12 flex items-center gap-6"
            >
                <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-brand-purple" />
                <span className="font-mono text-sm md:text-xl text-gray-400 tracking-[0.4em] uppercase">
                    The Future is Autonomous
                </span>
                <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-brand-pink" />
            </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">Scroll to Explore</span>
            <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
                <motion.div 
                    animate={{ top: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute w-full h-1/2 bg-gradient-to-b from-transparent via-brand-purple to-transparent"
                />
            </div>
        </motion.div>
    </div>
  );
};

export default Intro;