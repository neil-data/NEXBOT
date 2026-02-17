import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { title: "Build", desc: "Define your agent's persona and knowledge base." },
  { title: "Customize", desc: "Fine-tune behavior with granular controls." },
  { title: "Deploy", desc: "Push to production across all channels instantly." },
  { title: "Scale", desc: "Let NexBot handle millions of concurrent interactions." }
];

const Timeline: React.FC = () => {
  const componentRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line
      gsap.fromTo(lineRef.current, 
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: componentRef.current,
            start: 'top center',
            end: 'bottom center',
            scrub: 1
          }
        }
      );

      // Animate items
      const items = gsap.utils.toArray('.timeline-item');
      items.forEach((item: any) => {
        gsap.fromTo(item,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1
            }
          }
        );
      });
    }, componentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={componentRef} className="py-32 relative overflow-hidden bg-brand-dark/30">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-20 text-center">
          From Concept to <span className="text-gradient">Reality</span>
        </h2>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line Container */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -ml-0.5 md:transform md:-translate-x-1/2">
             <div ref={lineRef} className="w-full bg-gradient-to-b from-brand-purple to-brand-pink shadow-[0_0_15px_rgba(138,43,226,0.5)]" />
          </div>

          {steps.map((step, index) => (
            <div key={index} className={`timeline-item flex flex-col md:flex-row items-center mb-24 last:mb-0 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Content */}
              <div className="md:w-1/2 p-6 md:px-12">
                <div className={`text-left ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </div>
              </div>

              {/* Dot */}
              <div className="absolute left-[20px] md:left-1/2 w-10 h-10 -ml-5 md:ml-0 md:transform md:-translate-x-1/2 flex items-center justify-center">
                <div className="w-4 h-4 bg-brand-black border-2 border-brand-purple rounded-full shadow-[0_0_10px_rgba(138,43,226,0.8)] z-20" />
              </div>

              {/* Spacer for opposite side */}
              <div className="hidden md:block md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;