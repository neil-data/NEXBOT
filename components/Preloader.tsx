import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 100;
    const intervalTime = duration / steps;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count === 100) {
      setTimeout(onComplete, 500);
    }
  }, [count, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[9999] bg-black text-white flex flex-col justify-end p-8 md:p-20 overflow-hidden"
    >
      <div className="flex flex-col items-start w-full max-w-[90vw] mx-auto">
         <div className="flex justify-between w-full items-end mb-4 border-b border-white/20 pb-4">
            <span className="font-mono text-xs md:text-sm text-gray-400">
               SYSTEM_INITIALIZATION
            </span>
            <span className="font-mono text-xs md:text-sm text-gray-400">
               V 2.0.4
            </span>
         </div>
         
         <div className="relative overflow-hidden">
            <motion.h1 
               className="text-[15vw] leading-[0.85] font-bold tracking-tighter"
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 1 }}
            >
               {count}%
            </motion.h1>
         </div>
      </div>
    </motion.div>
  );
};

export default Preloader;