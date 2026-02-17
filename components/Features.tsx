import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Terminal, ShoppingBag, BarChart3 } from 'lucide-react';

const features = [
  {
    title: "AI Bot Studio",
    description: "Visual node-based editor for designing complex conversational flows and behaviors.",
    icon: <Bot size={32} className="text-brand-purple" />,
    delay: 0.2
  },
  {
    title: "Dev Mode",
    description: "Direct access to the underlying logic. Write TypeScript functions to extend capabilities.",
    icon: <Terminal size={32} className="text-brand-pink" />,
    delay: 0.3
  },
  {
    title: "Automation Marketplace",
    description: "Pre-built skills and integrations. Connect to Notion, Slack, and Linear in one click.",
    icon: <ShoppingBag size={32} className="text-blue-400" />,
    delay: 0.4
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time insights into bot performance, user sentiment, and conversation quality.",
    icon: <BarChart3 size={32} className="text-green-400" />,
    delay: 0.5
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything you need to <span className="text-gradient">Scale</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            NexBot provides a comprehensive suite of tools designed for the modern AI engineer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 rounded-2xl relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="mb-6 p-3 bg-white/5 rounded-lg w-fit group-hover:bg-white/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-purple to-brand-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;