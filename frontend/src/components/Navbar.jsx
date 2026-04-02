import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Classes', path: '/classes' },
    { title: 'Plans', path: '/plans' },
    { title: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 px-6 py-4 ${isScrolled ? 'glass py-3' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <NavLink to="/" className="text-2xl font-black font-heading tracking-tighter text-white">
          IRON <span className="text-primary italic">CORE</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.title}
              to={link.path}
              className={({ isActive }) => `text-xs uppercase tracking-widest font-bold hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-white'}`}
            >
              {link.title}
            </NavLink>
          ))}
          <NavLink to="/login" className="btn-primary py-2 px-6 text-xs">
            Join Now
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col items-center py-10 gap-6"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.title}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg uppercase tracking-widest font-black text-white hover:text-primary"
              >
                {link.title}
              </NavLink>
            ))}
            <NavLink to="/login" onClick={() => setIsMenuOpen(false)} className="btn-primary">
              Join Now
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
