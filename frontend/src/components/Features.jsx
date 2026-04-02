import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp, Users } from 'lucide-react';

const Features = () => {
  const features = [
    { title: 'ELITE TRAINERS', icon: <Users />, text: 'World-class professionals with decade-plus experience in professional bodybuilding and strength coaching.' },
    { title: 'HI-PERFORMANCE', icon: <Zap />, text: 'Our facilities use the latest high-performance equipment designed for maximum muscle engagement.' },
    { title: 'PREMIUM RECOVERY', icon: <Shield />, text: 'Cryotherapy, saunas, and elite physiotherapy support for accelerated recovery and performance.' },
    { title: 'DEDICATED GROWTH', icon: <TrendingUp />, text: 'Progressive training models designed to push you beyond your perceived limits and achieve mastery.' },
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-premium group"
          >
            <div className="text-primary mb-6 transition-transform group-hover:scale-110">
              {React.cloneElement(f.icon, { size: 40 })}
            </div>
            <h3 className="text-xl font-black mb-4 group-hover:text-primary transition-colors">{f.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
