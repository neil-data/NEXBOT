import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Starter",
      price: "₹0",
      features: ["2 Bots", "1,000 msg/mo", "Community Support", "Basic Analytics"],
      glow: false
    },
    {
      name: "Pro",
      price: "₹3,999",
      features: ["Unlimited Bots", "50,000 msg/mo", "Priority Support", "Advanced Analytics", "Custom Integrations"],
      glow: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Dedicated Infrastructure", "Unlimited Throughput", "SLA Support", "On-premise Deployment"],
      glow: false
    }
  ];

  return (
    <section id="pricing" className="py-32 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-4">Simple <span className="text-gradient">Pricing</span></h2>
        <p className="text-gray-400">Start free. Scale as you grow.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`relative p-8 rounded-2xl border flex flex-col ${
              plan.glow 
                ? 'bg-white/5 border-brand-purple/50 shadow-[0_0_30px_rgba(138,43,226,0.15)]' 
                : 'bg-black/40 border-white/10'
            }`}
          >
            {plan.glow && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
            )}
            
            <h3 className="text-xl font-medium text-gray-300 mb-2">{plan.name}</h3>
            <div className="text-4xl font-bold text-white mb-6">
              {plan.price} <span className="text-sm font-normal text-gray-500">/month</span>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feat, i) => (
                <li key={i} className="flex items-center text-sm text-gray-400">
                  <Check size={16} className="text-brand-purple mr-3" />
                  {feat}
                </li>
              ))}
            </ul>

            <button className={`w-full py-3 rounded-lg font-medium transition-all ${
              plan.glow 
                ? 'bg-brand-purple hover:bg-brand-purple/80 text-white' 
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}>
              Choose {plan.name}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;