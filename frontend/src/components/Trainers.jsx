import React from 'react';
import { motion } from 'framer-motion';

const Trainers = () => {
    const trainers = [
        { name: 'Marcus Thorne', role: 'Elite Strength Coach', text: 'Former Olympian with 15 years experience in powerlifting and strength biomechanics.' },
        { name: 'Elena Vance', role: 'Hypertrophy Specialist', text: 'Master of muscle isolation and metabolic conditioning for elite physique transformation.' },
        { name: 'Dante King', role: 'Performance Director', text: 'Architect of elite sports performance and high-intensity tactical training protocols.' },
    ];

    return (
        <section className="py-32 px-6 max-w-7xl mx-auto">
            <header className="mb-20 text-center">
                <span className="text-primary text-[10px] uppercase font-black tracking-[0.5em] mb-4 block">The Front Line</span>
                <h2 className="text-4xl md:text-7xl font-black mb-8 italic">ELITE <span className="text-white/20 italic font-black">COMMANDERS</span></h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {trainers.map((t, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                        className="group relative overflow-hidden h-[500px] bg-white/5 border border-white/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                        
                        <div className="absolute top-10 left-10 z-20">
                           <h3 className="text-3xl font-black leading-none mb-1 group-hover:text-primary transition-colors uppercase italic">{t.name}</h3>
                           <p className="text-[10px] uppercase font-black tracking-[0.3em] text-white/50">{t.role}</p>
                        </div>

                        <div className="absolute bottom-10 left-10 right-10 z-20">
                            <p className="text-sm font-bold text-white/40 leading-relaxed group-hover:text-white transition-colors duration-500 uppercase tracking-widest">{t.text}</p>
                        </div>

                        {/* Background effect */}
                        <div className="absolute inset-0 bg-white/5 group-hover:bg-primary/5 transition-all duration-700 pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Trainers;
