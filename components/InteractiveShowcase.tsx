import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import ShowcaseScene from './3d/ShowcaseScene';

const InteractiveShowcase: React.FC = () => {
  return (
    <section className="h-[80vh] w-full relative border-y border-white/5">
       <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <ShowcaseScene />
          </Suspense>
       </div>
       
       <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center bg-black/40 backdrop-blur-md p-12 rounded-3xl border border-white/10"
          >
             <h2 className="text-4xl font-bold mb-4">Inside NexBot</h2>
             <p className="text-gray-300 max-w-md">
                Experience the engine that powers the next generation of autonomy. 
                Visualized in real-time.
             </p>
          </motion.div>
       </div>
    </section>
  );
};

export default InteractiveShowcase;