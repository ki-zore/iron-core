import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Plans = () => {
  const plans = [
    { title: 'Essential', price: '49', features: ['Full Equipment Access', 'Standard Classes', 'Expert Support'] },
    { title: 'ELITE PRO', price: '99', features: ['Everything in Essential', 'Premium Classes', 'Weekly Trainer Session', 'Recovery Suite Access'], mostPopular: true },
    { title: 'CHAMPION', price: '199', features: ['Elite Pro Benefits', 'Private Sessions', 'Nutrition Plans', 'VIP Amenities'] },
  ];

  return (
    <section className="py-24 px-6 bg-surface/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center tracking-tight">MEMBERSHIP <span className="text-primary italic">TIERS</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 border relative overflow-hidden group ${p.mostPopular ? 'border-primary ring-1 ring-primary/30 py-14 -translate-y-4' : 'border-white/10 opacity-70 hover:opacity-100'}`}
            >
              {p.mostPopular && (
                <div className="absolute top-0 left-0 w-full bg-primary text-black text-[10px] uppercase font-black py-1 text-center tracking-widest">
                  Most Popular Choice
                </div>
              )}
              <h3 className="text-2xl font-black mb-1 italic uppercase">{p.title}</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-5xl font-black">${p.price}</span>
                <span className="text-white/40 uppercase text-xs font-bold tracking-widest italic">/Month</span>
              </div>
              
              <ul className="space-y-4 mb-14">
                {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-white/70">
                        <Check size={16} className="text-primary" />
                        <span>{f}</span>
                    </li>
                ))}
              </ul>
              <button className={`w-full py-4 font-black uppercase text-xs tracking-widest transition-all ${p.mostPopular ? 'bg-primary text-black' : 'border border-white/20 hover:border-white'}`}>
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;
