import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Terminal, AlertTriangle, Info } from 'lucide-react';
import { GlitchText } from '../components/effects/GlitchText';

type View = 'BAIT' | 'SWITCH' | 'MORE';

const BuilderBriefing: React.FC = () => {
    const navigate = useNavigate();
    const [view, setView] = useState<View>('BAIT');
    const [isGlitching, setIsGlitching] = useState(false);

    const handleStartTraining = () => {
        setIsGlitching(true);
        setTimeout(() => {
            setView('SWITCH');
            setIsGlitching(false);
        }, 1000);
    };

    const renderBait = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center text-center space-y-8"
        >
            {/* Header */}
            <header className="w-full flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                    <span className="text-xl font-black tracking-tighter uppercase italic">Flux Corp</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-l border-slate-800 pl-2">Algorithm Lab</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[9px] font-black uppercase tracking-widest">
                    ✓ STUDENT ACCESS GRANTED
                </div>
            </header>

            {/* Hero */}
            <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none">
                    Build the <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                        <GlitchText speed={4000} enableShadows={false}>Perfect Algorithm</GlitchText>
                    </span>
                </h1>
                <p className="max-w-xl mx-auto text-slate-400 font-medium text-lg lg:text-xl">
                    Design an app that gives users exactly what they want
                </p>
            </div>

            {/* Mission Brief */}
            <div className="w-full max-w-2xl bg-slate-900/50 backdrop-blur-xl p-8 rounded-[2rem] border border-white/5 text-left relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                    <Terminal size={120} />
                </div>
                <h3 className="text-sm font-black text-blue-400 uppercase tracking-[0.3em] mb-6 italic">Your Mission:</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-blue-500/10">📊</div>
                        <span className="text-slate-300 font-bold">Collect user data to understand preferences</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-indigo-500/10">🎯</div>
                        <span className="text-slate-300 font-bold">Predict what they'll love next</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-purple-500/10">⚡</div>
                        <span className="text-slate-300 font-bold">Serve content so fast they never leave</span>
                    </div>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                    e.preventDefault();
                    handleStartTraining();
                }}
                className="group bg-blue-600 hover:bg-white hover:text-blue-900 text-white px-12 py-5 rounded-full font-black text-xl flex items-center gap-3 shadow-2xl shadow-blue-500/20 transition-all outline-none relative z-[110]"
            >
                START TRAINING <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
        </motion.div>
    );

    const renderSwitch = () => (
        <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-8"
        >
            <div className="w-full max-w-3xl border-2 border-red-500/50 bg-red-950/20 backdrop-blur-2xl p-6 lg:p-8 rounded-[2rem] relative overflow-hidden shadow-[0_0_50px_rgba(239,68,68,0.1)]">
                {/* Warning Glow */}
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-red-600/20 blur-[100px]" />
                <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-red-600/20 blur-[100px]" />

                <div className="flex flex-col items-center space-y-4">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center text-red-500 mb-1"
                    >
                        <AlertTriangle size={32} />
                    </motion.div>

                    <h2 className="text-2xl lg:text-4xl font-black italic uppercase tracking-tighter text-red-500">
                        Bait and Switch.
                    </h2>

                    <div className="space-y-3 text-left w-full">
                        <p className="text-base lg:text-lg font-medium text-slate-300">
                            The "Algorithm Builder" was just a job interview.
                            <span className="block text-yellow-400 font-black mt-2 italic text-xl">You're now working for Flux Corp.</span>
                        </p>

                        <div className="bg-red-900/30 p-6 rounded-2xl border border-red-500/30">
                            <p className="text-white font-bold leading-relaxed mb-4">
                                "Clicks can lie. People click things by accident, or out of habit.
                                <span className="text-red-400 block mt-1 uppercase">To truly know a user, we need their biology."</span>
                            </p>
                            <div className="grid grid-cols-2 gap-4 text-xs font-black text-slate-400">
                                <div className="flex items-center gap-2">👁️ EYE TRACKING</div>
                                <div className="flex items-center gap-2">👤 FACE SCANS</div>
                                <div className="flex items-center gap-2">💓 STRESS DETECTION</div>
                                <div className="flex items-center gap-2">📂 HIDDEN METADATA</div>
                            </div>
                        </div>

                        <div className="bg-blue-900/20 p-6 rounded-2xl border border-blue-500/30 w-full text-left">
                            <h3 className="font-black text-xs uppercase tracking-widest text-blue-300 mb-4 text-center">THE FLUX CORP BRIEFING:</h3>
                            <div className="space-y-4">
                                <p className="text-sm text-slate-300">
                                    In Lesson 1, you saw how a system hurts a stranger like <span className="text-white font-bold">Jamie</span>.
                                </p>
                                <p className="text-sm text-slate-300">
                                    In Lesson 2, you'll see how that same system is watching <span className="text-blue-400 font-bold uppercase tracking-widest">YOU</span>.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                        <button
                            onClick={() => navigate('/station-1')}
                            className="flex-1 bg-red-600 hover:bg-white hover:text-red-600 text-white py-3 rounded-lg font-black text-base transition-all shadow-xl shadow-red-900/20"
                        >
                            I'M READY →
                        </button>
                        <button
                            onClick={() => setView('MORE')}
                            className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-lg font-black text-base transition-all border border-white/5 flex items-center justify-center gap-2"
                        >
                            <Info size={16} /> TELL ME MORE
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );

    const renderMore = () => (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-center space-y-12 pb-20"
        >
            <div className="max-w-4xl w-full space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter uppercase text-white">
                        The Algorithm <br />
                        <span className="text-blue-400">Pipeline</span>
                    </h2>
                    <p className="text-slate-400 text-lg">How the "Concrete Trap" works</p>
                </div>

                {/* Pipeline Steps */}
                <div className="space-y-12 relative px-4">
                    {/* Progress line */}
                    <div className="absolute left-[39px] sm:left-[51px] top-10 bottom-10 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-red-500 opacity-20" />

                    {[
                        { num: 1, title: 'COLLECT', desc: 'Track every click, scroll, and second spent', example: 'You click ONE prank video by accident', color: 'blue' },
                        { num: 2, title: 'CRUNCH', desc: 'Calculate patterns: "80% pranks, 20% science"', example: 'The trap: 1 out of 1 videos = 100% pranks', color: 'indigo' },
                        { num: 3, title: 'PREDICT', desc: 'Label you: "Prank Lover - 95% confidence"', example: 'The problem: This label is PERMANENT', color: 'purple' },
                        { num: 4, title: 'FREEZE', desc: 'Lock your next 50 recommendations instantly', example: 'Freezes in 0.002 seconds, takes 2 weeks to unfreeze', color: 'red' },
                        { num: 5, title: 'SERVE', desc: 'Your sidebar only shows pranks - forever', example: "You're trapped: Even searching 'science' won't help", color: 'orange' },
                    ].map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-6 sm:gap-10"
                        >
                            <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-${step.color}-600 flex items-center justify-center text-xl sm:text-2xl font-black shadow-xl shadow-${step.color}-500/20 shrink-0 z-10`}>
                                {step.num}
                            </div>
                            <div className="flex-1 space-y-2 pt-2">
                                <h3 className={`text-xl sm:text-2xl font-black italic text-${step.color}-400 uppercase tracking-tighter`}>{step.title}</h3>
                                <p className="text-base sm:text-lg text-slate-300 font-medium">{step.desc}</p>
                                <div className={`bg-${step.color}-950/30 p-4 rounded-xl border border-${step.color}-500/20 text-xs sm:text-sm italic font-bold text-slate-400`}>
                                    <strong>Example:</strong> {step.example}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* The Insight */}
                <div className="bg-gradient-to-r from-red-900/40 to-orange-900/40 p-8 sm:p-12 rounded-[2.5rem] border-2 border-red-500/50 text-center space-y-4 shadow-[0_0_50px_rgba(239,68,68,0.1)]">
                    <h3 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter">The "Concrete Trap"</h3>
                    <div className="space-y-2">
                        <p className="text-lg sm:text-xl font-medium text-slate-300">Your data starts as <span className="text-blue-400 font-black italic tracking-widest uppercase">liquid</span> (free to change)</p>
                        <p className="text-lg sm:text-xl font-medium text-slate-300">But the algorithm makes it <span className="text-red-500 font-black italic tracking-widest uppercase">concrete</span> (frozen forever)</p>
                    </div>
                    <p className="text-2xl sm:text-3xl font-black text-yellow-400 italic tracking-tighter pt-4 animate-pulse">
                        Fast to catch. Slow to forgive.
                    </p>
                </div>

                {/* Final CTA */}
                <div className="flex flex-col items-center space-y-6 pt-8">
                    <p className="text-slate-400 text-lg font-medium text-center italic">
                        This might feel uncomfortable. That's the point.
                    </p>
                    <button
                        onClick={() => navigate('/station-1')}
                        className="bg-blue-600 hover:bg-white hover:text-blue-900 text-white px-12 py-5 rounded-full font-black text-2xl shadow-2xl shadow-blue-500/30 transition-all flex items-center gap-3"
                    >
                        I'M READY TO START <ChevronRight />
                    </button>
                    <button
                        onClick={() => setView('SWITCH')}
                        className="text-slate-500 hover:text-slate-300 font-bold uppercase tracking-widest text-xs transition-colors"
                    >
                        ← Back to Warning
                    </button>
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className={`h-full bg-slate-950 text-white font-sans selection:bg-blue-500/30 overflow-y-auto overflow-x-hidden relative custom-scrollbar transition-colors duration-500 ${view === 'SWITCH' ? 'bg-black' : ''}`}>
            {/* Glitch Overlay */}
            <AnimatePresence>
                {isGlitching && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-white mix-blend-difference pointer-events-none overflow-hidden"
                    >
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-full h-[5px] bg-red-500"
                                style={{
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 10 - 5}%`,
                                    opacity: Math.random(),
                                    transform: `scaleX(${Math.random() * 211})`
                                }}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Narrative Grid */}
            <div className={`fixed inset-0 opacity-20 pointer-events-none transition-opacity duration-1000 ${view === 'SWITCH' ? 'opacity-40' : ''}`}>
                <div className={`absolute inset-0 transition-colors duration-1000 ${view === 'BAIT' ? 'bg-[radial-gradient(circle_at_50%_50%,#3b82f633,transparent)]' : 'bg-[radial-gradient(circle_at_50%_50%,#ef444422,transparent)]'}`} />
                <div className="grid grid-cols-10 h-full w-full">
                    {[...Array(100)].map((_, i) => (
                        <div key={i} className="border-[0.5px] border-white/5" />
                    ))}
                </div>
            </div>

            <main className="relative z-10 max-w-5xl mx-auto px-6 py-8 lg:py-12">
                <AnimatePresence mode="wait">
                    {view === 'BAIT' && renderBait()}
                    {view === 'SWITCH' && renderSwitch()}
                    {view === 'MORE' && renderMore()}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default BuilderBriefing;
