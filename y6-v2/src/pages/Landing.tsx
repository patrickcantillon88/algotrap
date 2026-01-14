import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Circle, MousePointer2, AlertTriangle, ArrowRight, Brain, Lock } from 'lucide-react';
import { GlitchText } from '../components/effects/GlitchText';

const Landing: React.FC = () => {
    const navigate = useNavigate();
    const [hoveredSection, setHoveredSection] = useState<'NONE' | 'LESSON1' | 'LESSON2'>('NONE');

    return (
        <div className="h-full bg-slate-950 text-white relative overflow-hidden font-sans selection:bg-purple-500/30">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className={`absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-900/20 to-transparent transition-opacity duration-700 ${hoveredSection === 'LESSON2' ? 'opacity-20' : 'opacity-100'}`} />
                <div className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-900/20 to-transparent transition-opacity duration-700 ${hoveredSection === 'LESSON1' ? 'opacity-20' : 'opacity-100'}`} />
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <main className="relative z-10 h-full flex flex-col items-center justify-center p-6 lg:p-12">

                {/* Header */}
                <header className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-4 animate-fade-in">
                        <Circle size={8} className="text-green-500 animate-pulse" fill="currentColor" />
                        Algorithmic Literacy Module v2.1
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none">
                        The Architect's <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-red-400">
                            <GlitchText speed={4000} enableShadows={true}>TRAP</GlitchText>
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto font-medium">
                        Two lessons on how digital systems capture, control, and capitalize on your attention.
                    </p>
                </header>

                {/* Lesson Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">

                    {/* LESSON 1 CARD */}
                    <motion.div
                        onHoverStart={() => setHoveredSection('LESSON1')}
                        onHoverEnd={() => setHoveredSection('NONE')}
                        onClick={() => navigate('/intro')}
                        className="group relative h-80 lg:h-96 bg-slate-900/50 hover:bg-blue-950/30 border border-slate-800 hover:border-blue-500/50 rounded-[2.5rem] p-8 lg:p-10 cursor-pointer overflow-hidden transition-all duration-500 flex flex-col justify-between"
                        whileHover={{ scale: 1.02, y: -5 }}
                    >
                        {/* Background Deco */}
                        <div className="absolute -right-10 -top-10 text-blue-900/20 group-hover:text-blue-600/20 transition-colors duration-500">
                            <MousePointer2 size={240} strokeWidth={1} />
                        </div>

                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-start">
                                <div className="bg-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-blue-900/40">1</div>
                                <div className="px-3 py-1 bg-blue-900/30 border border-blue-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-blue-300">
                                    The Trap
                                </div>
                            </div>

                            <div>
                                <h2 className="text-3xl lg:text-4xl font-black uppercase italic tracking-tight mb-2 group-hover:text-blue-200 transition-colors">
                                    Enter The Loop
                                </h2>
                                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs group-hover:text-slate-300 transition-colors">
                                    Experience how 5 clicks can lock you into a filter bubble forever. Build your own sticky algorithm.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-blue-500 font-bold uppercase text-xs tracking-widest group-hover:gap-4 transition-all">
                            Start Lesson <ArrowRight size={16} />
                        </div>
                    </motion.div>

                    {/* LESSON 2 CARD */}
                    <motion.div
                        onHoverStart={() => setHoveredSection('LESSON2')}
                        onHoverEnd={() => setHoveredSection('NONE')}
                        onClick={() => navigate('/lesson2/briefing')}
                        className="group relative h-80 lg:h-96 bg-slate-900/50 hover:bg-red-950/30 border border-slate-800 hover:border-red-500/50 rounded-[2.5rem] p-8 lg:p-10 cursor-pointer overflow-hidden transition-all duration-500 flex flex-col justify-between"
                        whileHover={{ scale: 1.02, y: -5 }}
                    >
                        {/* Background Deco */}
                        <div className="absolute -right-10 -top-10 text-red-900/20 group-hover:text-red-600/20 transition-colors duration-500">
                            <Brain size={240} strokeWidth={1} />
                        </div>

                        <div className="space-y-4 relative z-10">
                            <div className="flex justify-between items-start">
                                <div className="bg-gradient-to-br from-red-600 to-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-red-900/40">2</div>
                                <div className="px-3 py-1 bg-red-900/30 border border-red-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-red-300">
                                    The Switch
                                </div>
                            </div>

                            <div>
                                <h2 className="text-3xl lg:text-4xl font-black uppercase italic tracking-tight mb-2 group-hover:text-red-200 transition-colors">
                                    You Are The Product
                                </h2>
                                <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs group-hover:text-slate-300 transition-colors">
                                    The "Bait-and-Switch". Discover what face-tracking AI actually sees when you think you're just playing a game.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-red-500 font-bold uppercase text-xs tracking-widest group-hover:gap-4 transition-all">
                            Start Lesson <ArrowRight size={16} />
                        </div>
                    </motion.div>

                </div>

                {/* Footer Info */}
                <div className="mt-16 flex gap-8 text-slate-500 text-xs font-mono uppercase tracking-widest opacity-50">
                    <span className="flex items-center gap-2"><Lock size={12} /> Local Storage Only</span>
                    <span className="flex items-center gap-2"><AlertTriangle size={12} /> Educational Simulation</span>
                </div>
            </main>
        </div>
    );
};

export default Landing;
