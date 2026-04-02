import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
    // Standard Lucide icons sometimes have export issues in dev cache. 
    // Using inline SVGs for social icons to ensure 100% reliability.
    const SocialIcon = ({ d }) => (
        <svg 
            viewBox="0 0 24 24" 
            width="20" 
            height="20" 
            stroke="currentColor" 
            strokeWidth="2" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="hover:text-primary cursor-pointer transition-colors"
        >
            <path d={d} />
        </svg>
    );

    const icons = {
        instagram: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01",
        twitter: "M22 4s-1 2.17-2.41 3.06a8 8 0 1 1-11.58 4.06 15 15 0 0 0 9.33-4.56A10 10 0 0 0 22 4z",
        facebook: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
    };

    return (
        <footer className="pt-32 pb-20 px-6 border-t border-white/5 bg-black overflow-hidden relative">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-20 relative z-10">
                <div className="max-w-md">
                    <h2 className="text-4xl font-black mb-8 italic uppercase tracking-tighter">IRON <span className="text-primary italic">CORE</span></h2>
                    <p className="text-white/40 text-sm uppercase tracking-widest leading-loose font-bold mb-10">The world standard for elite physical performance. No excuses. Only results. <br /> Built for those who refuse to be average.</p>
                    
                    <div className="flex gap-10">
                        <SocialIcon d={icons.instagram} />
                        <SocialIcon d={icons.twitter} />
                        <SocialIcon d={icons.facebook} />
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-16 uppercase tracking-widest text-xs font-black italic">
                    <div className="space-y-6">
                        <span className="text-white/20 block text-[10px] non-italic">Sitemap</span>
                        <a href="#" className="hover:text-primary transition-colors block">Home</a>
                        <a href="#" className="hover:text-primary transition-colors block">Classes</a>
                        <a href="#" className="hover:text-primary transition-colors block">Plans</a>
                    </div>
                    <div className="space-y-6">
                        <span className="text-white/20 block text-[10px] non-italic">Support</span>
                        <a href="#" className="hover:text-primary transition-colors block">Privacy</a>
                        <a href="#" className="hover:text-primary transition-colors block">Cookies</a>
                        <a href="#" className="hover:text-primary transition-colors block">TOS</a>
                    </div>
                </div>

                <div className="w-full md:w-auto">
                    <h4 className="text-xs uppercase font-black tracking-widest text-white/50 mb-6">Stay Dedicated</h4>
                    <form className="flex border-b border-white/20 hover:border-primary transition-colors duration-500 max-w-sm">
                        <input type="email" placeholder="YOUR TRANSMISSION EMAIL" className="bg-transparent py-4 text-xs font-black uppercase tracking-widest outline-none w-full" />
                        <button type="submit"><ArrowUpRight size={24} className="text-primary" /></button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-32 flex flex-col md:flex-row items-center justify-between text-[10px] text-white/20 uppercase font-black tracking-[0.4em] relative z-10 gap-6">
                <span>© 2026 IRON CORE. ALL RIGHTS RESERVED.</span>
                <span>DESIGNED FOR DOMINANCE</span>
            </div>

            <div className="absolute right-0 bottom-0 text-[30vw] font-black italic text-white/5 pointer-events-none translate-y-1/2 leading-none">CORE</div>
        </footer>
    );
};

export default Footer;
