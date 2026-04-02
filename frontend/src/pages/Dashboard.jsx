import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, Settings, LogOut, Activity } from 'lucide-react';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) {
        return (
            <div className="h-screen flex items-center justify-center pt-20">
                <p className="text-white/40 uppercase tracking-[0.5em] font-black italic">ACCESS DENIED. PLEASE LOGIN.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black pt-24 px-6 md:px-20 pb-20">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <span className="text-primary text-[10px] uppercase font-black tracking-[0.4em] mb-2 block font-heading">Personnel Overview</span>
                        <h1 className="text-4xl md:text-7xl font-black">{user.name.split(' ')[0]} <span className="text-white/20 italic">{user.name.split(' ')[1] || 'CORE'}</span></h1>
                    </motion.div>
                    
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-4">
                        <div className="text-right hidden md:block">
                            <span className="block text-[10px] uppercase font-black text-white/50 tracking-widest leading-none">Membership Status</span>
                            <span className="text-sm font-black text-primary italic uppercase">{user.membershipStatus || 'PROVISIONAL'}</span>
                        </div>
                        <button onClick={() => { logout(); navigate('/'); }} className="p-4 border border-white/10 hover:border-red-500 transition-colors group">
                            <LogOut size={20} className="group-hover:text-red-500" />
                        </button>
                    </motion.div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Nav */}
                    <div className="lg:col-span-1 space-y-2">
                        {[
                            { label: 'Overview', icon: <Activity size={18} />, active: true },
                            { label: 'My Bookings', icon: <Calendar size={18} /> },
                            { label: 'Profile', icon: <User size={18} /> },
                            { label: 'Settings', icon: <Settings size={18} /> },
                        ].map((item, i) => (
                            <button key={i} className={`w-full flex items-center gap-4 p-4 text-xs font-black uppercase tracking-widest transition-all ${item.active ? 'bg-primary text-black' : 'hover:bg-white/5 text-white/50'}`}>
                                {item.icon}
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Main Stats Area */}
                    <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="card-premium h-64 flex flex-col justify-between">
                            <h3 className="text-xs uppercase font-black text-white/40 tracking-widest">Training Sessions</h3>
                            <div>
                                <span className="text-7xl font-black">12</span>
                                <span className="text-xs text-primary font-black uppercase italic ml-2">Done</span>
                            </div>
                            <div className="w-full bg-white/5 h-[2px]">
                                <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ duration: 1.5 }} className="bg-primary h-full" />
                            </div>
                        </div>

                        <div className="card-premium h-64 flex flex-col justify-between border-primary/20">
                            <h3 className="text-xs uppercase font-black text-white/40 tracking-widest">Current Plan</h3>
                            <div>
                                <span className="block text-2xl font-black text-primary italic uppercase mb-1">ELITE PRO</span>
                                <span className="text-xs text-white/50 uppercase tracking-widest font-bold">Renewing in 14 days</span>
                            </div>
                            <button className="text-left text-[10px] items-center gap-2 flex font-black uppercase tracking-widest text-white/40 hover:text-white transition-all">
                                View Details {'->'}
                            </button>
                        </div>

                        {/* Recent Bookings Placeholder */}
                        <div className="md:col-span-2 glass border border-white/5 p-10 min-h-64">
                            <h3 className="text-xs uppercase font-black mb-10 tracking-widest text-white/40">Upcoming Strategic Sessions</h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 bg-white/5 flex items-center justify-center font-black text-xs text-primary border border-white/10">MON</div>
                                        <div>
                                            <h4 className="text-lg font-black uppercase italic leading-none mb-1 text-white">Hypertrophy Training</h4>
                                            <p className="text-[10px] uppercase font-black text-white/30 tracking-widest">08:00 AM - 10:00 AM • Trainer: MAXIMUS</p>
                                        </div>
                                    </div>
                                    <button className="text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 border border-white/10 hover:border-red-500 hover:text-red-500 transition-all">Cancel Slot</button>
                                </div>
                                <p className="text-center py-10 text-[10px] uppercase font-black text-white/20 tracking-[0.5em] italic">... END OF DATA ...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
