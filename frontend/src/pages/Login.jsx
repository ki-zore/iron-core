import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass p-10 border border-white/10"
      >
        <h2 className="text-3xl font-black mb-2 text-center">ACCESS CORE</h2>
        <p className="text-center text-white/50 mb-10 uppercase text-xs tracking-widest italic font-bold">Authorized Personnel Only</p>
        
        {error && <div className="p-4 mb-6 bg-red-500/20 border border-red-500 text-xs uppercase tracking-widest text-red-100 text-center">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] uppercase font-black mb-2 tracking-[0.2em] text-white/50">Email Address</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/50 border border-white/20 p-4 focus:border-primary outline-none text-sm transition-all"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase font-black mb-2 tracking-[0.2em] text-white/50">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/50 border border-white/20 p-4 focus:border-primary outline-none text-sm transition-all"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-4 text-xs">Authorize Login</button>
        </form>
        
        <p className="mt-8 text-center text-xs text-white/40 uppercase tracking-widest font-bold">
          New Potential Core? <NavLink to="/register" className="text-primary hover:underline italic">Initialize Application</NavLink>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
