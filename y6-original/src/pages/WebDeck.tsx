import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Terminal, AlertTriangle, Eye, Lock, Target, Brain, Camera, Database, Play, Home } from 'lucide-react';

const SLIDES = [
    {
        id: 'welcome',
        title: 'WELCOME TO THE LAB',
        render: () => (
            <div className="flex flex-col items-center justify-center h-full space-y-6">
                <header className="flex flex-col items-center gap-2 mb-2">
                    <div className="flex items-center gap-2 opacity-50">
                        <Terminal size={20} />
                        <span className="font-mono tracking-widest uppercase text-sm">Flux Corp // Algorithm Lab</span>
                    </div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter italic">
                        Build The <span className="text-blue-500">Perfect App</span>
                    </h1>
                </header>

                <div className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-2xl bg-black">
                    <video
                        src="/intro-video.mp4"
                        className="w-full h-full object-contain"
                        controls
                        playsInline
                    />
                </div>

                <div className="text-center space-y-4 max-w-2xl">
                    <div className="bg-slate-900/80 p-4 rounded-xl border border-blue-500/30 backdrop-blur-md">
                        <p className="text-lg text-slate-300 font-medium">Your Mission:</p>
                        <p className="text-base text-slate-400">Design an algorithm that gives users <span className="text-white font-bold">exactly what they want.</span></p>
                    </div>

                    <div className="animate-pulse">
                        <span className="text-blue-400 font-bold tracking-widest uppercase text-sm bg-blue-900/50 px-4 py-2 rounded-lg border border-blue-500/50">
                            Press Right Arrow to Next Slide
                        </span>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 'jamie',
        title: 'USER CASE #402: JAMIE',
        render: () => (
            <div className="flex flex-col lg:flex-row gap-12 items-center max-w-5xl mx-auto">
                <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-4 text-3xl font-black uppercase text-slate-500">
                        <span className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-white">J</span>
                        Case Study: Jamie
                    </div>
                    <div className="space-y-4 text-xl text-slate-300">
                        <div className="bg-slate-900 p-6 rounded-2xl border-l-4 border-green-500">
                            <strong className="text-green-400 block mb-1 text-sm uppercase tracking-wide">Interests</strong>
                            Science, Soccer, Digital Art
                        </div>
                        <div className="bg-slate-900 p-6 rounded-2xl border-l-4 border-red-500">
                            <strong className="text-red-400 block mb-1 text-sm uppercase tracking-wide">The Incident</strong>
                            Sibling clicked <span className="text-white font-black hover:underline cursor-pointer">ONE prank video</span> on unlocked tablet.
                        </div>
                    </div>
                </div>
                <div className="flex-1 bg-black p-8 rounded-3xl border border-slate-800 aspect-video flex flex-col items-center justify-center text-center">
                    <AlertTriangle size={64} className="text-red-500 mb-4 animate-bounce" />
                    <h3 className="text-2xl font-black text-white uppercase">Filter Bubble Active</h3>
                    <p className="text-slate-400 mt-2">Feed is now 100% "JUNK"</p>
                </div>
            </div>
        )
    },
    {
        id: 'pipeline',
        title: 'THE 5-STEP PIPELINE',
        render: () => (
            <div className="max-w-6xl mx-auto w-full">
                <div className="grid grid-cols-5 gap-4">
                    {[
                        { step: 1, title: 'COLLECT', icon: Database, desc: 'Track single click', color: 'bg-blue-600' },
                        { step: 2, title: 'CRUNCH', icon: Brain, desc: 'Calculate pattern', color: 'bg-indigo-600' },
                        { step: 3, title: 'PREDICT', icon: Target, desc: 'Guess preference', color: 'bg-purple-600' },
                        { step: 4, title: 'FREEZE', icon: Lock, desc: 'Lock profile', color: 'bg-red-600' },
                        { step: 5, title: 'SERVE', icon: Play, desc: 'Show only pranks', color: 'bg-orange-600' },
                    ].map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col items-center text-center space-y-4"
                        >
                            <div className={`${s.color} w-12 h-12 rounded-full flex items-center justify-center shadow-lg`}>
                                <s.icon className="text-white" size={24} />
                            </div>
                            <h3 className="font-black text-xl italic uppercase tracking-tighter">{s.title}</h3>
                            <p className="text-sm text-slate-400">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        )
    },
    {
        id: 'speed',
        title: 'THE SPEED TRAP',
        render: () => (
            <div className="flex flex-col items-center justify-center gap-12 max-w-4xl mx-auto">
                <div className="relative w-full">
                    {/* Speed Bar */}
                    <div className="flex items-end justify-between border-b-2 border-slate-700 pb-2 mb-8">
                        <div className="text-left">
                            <span className="text-6xl font-black text-green-400 tabular-nums">0.002s</span>
                            <span className="block text-slate-500 font-bold uppercase tracking-widest text-sm">Algorithm Decision Time</span>
                        </div>
                        <div className="text-right opacity-50">
                            <span className="text-4xl font-black text-slate-400 tabular-nums">14 DAYS</span>
                            <span className="block text-slate-600 font-bold uppercase tracking-widest text-xs">Human "Boredom" Realization</span>
                        </div>
                    </div>
                </div>
                <div className="bg-red-900/20 border border-red-500/30 p-8 rounded-3xl text-center">
                    <h3 className="text-3xl font-black text-red-400 uppercase italic tracking-tighter mb-2">The Gap</h3>
                    <p className="text-xl text-slate-300">
                        By the time you realize you're trapped, the algorithm is already <span className="text-white font-bold">2 weeks ahead of you.</span>
                    </p>
                </div>
            </div>
        )
    },
    {
        id: 'concrete',
        title: 'THE CONCRETE TRAP',
        render: () => (
            <div className="flex items-center justify-center gap-16 max-w-6xl mx-auto">
                <div className="bg-blue-900/20 p-8 rounded-3xl border border-blue-500/30 w-1/3 text-center space-y-4">
                    <div className="text-6xl text-blue-400">💧</div>
                    <h3 className="text-2xl font-black text-blue-400 uppercase">Liquid Data</h3>
                    <p className="text-slate-400">
                        When you first click, your data is "wet." It can be changed.
                    </p>
                    <div className="text-xs bg-black/30 p-2 rounded text-slate-500 font-mono">Dt = 0.002s</div>
                </div>

                <div className="text-4xl text-slate-600">→</div>

                <div className="bg-slate-800 p-8 rounded-3xl border border-slate-600 w-1/3 text-center space-y-4 grayscale">
                    <div className="text-6xl text-slate-400">🧱</div>
                    <h3 className="text-2xl font-black text-slate-300 uppercase">Concrete Profile</h3>
                    <p className="text-slate-400">
                        The algorithm hardens your choice into a permanent label.
                    </p>
                    <div className="text-xs bg-black/30 p-2 rounded text-slate-500 font-mono">Dt = FOREVER</div>
                </div>
            </div>
        )
    },
    {
        id: 'architect',
        title: 'THE ARCHITECT\'S CHOICE',
        render: () => (
            <div className="text-center space-y-8 max-w-3xl mx-auto">
                <h2 className="text-4xl font-black uppercase text-white">Mission: Save Jamie</h2>
                <div className="bg-slate-900 p-12 rounded-[2rem] border border-slate-700 space-y-8">
                    <div className="space-y-4">
                        <div className="flex justify-between text-sm font-bold uppercase text-slate-500">
                            <span>Revenue</span>
                            <span>High</span>
                        </div>
                        <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[90%]" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between text-sm font-bold uppercase text-slate-500">
                            <span>Fairness</span>
                            <span>Critical</span>
                        </div>
                        <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 w-[10%] animate-pulse" />
                        </div>
                    </div>

                    <div className="pt-8">
                        <p className="text-xl text-slate-300">
                            Can you find the <span className="text-blue-400 font-black">Fairness Override</span> to break the bubble?
                        </p>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 'switch',
        title: '⚠️ SYSTEM CRITICAL OVERRIDE',
        render: () => (
            <div className="flex flex-col items-center justify-center text-center space-y-8 h-full">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 0.5 }}
                >
                    <AlertTriangle size={120} className="text-red-500" />
                </motion.div>
                <h1 className="text-6xl font-black uppercase italic tracking-tighter text-red-500 glitched-text">
                    THE SWITCH
                </h1>
                <div className="max-w-2xl text-2xl font-medium text-slate-300 space-y-6">
                    <p>While you were saving Jamie...</p>
                    <p className="text-white text-4xl font-black">FLUX CORP WAS WATCHING YOU.</p>
                </div>
            </div>
        )
    },
    {
        id: 'profiler',
        title: 'STATION 1: THE PROFILER',
        render: () => (
            <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-center">
                <div className="flex-1 space-y-6">
                    <h2 className="text-4xl font-black text-blue-400 uppercase">The Assumption Machine</h2>
                    <ul className="space-y-4 text-xl text-slate-300">
                        <li className="flex items-center gap-4"><Camera className="text-blue-500" /> Scans for smiles/frowns</li>
                        <li className="flex items-center gap-4"><Eye className="text-blue-500" /> Tracks blink rate</li>
                        <li className="flex items-center gap-4"><Brain className="text-blue-500" /> Measures head tilt</li>
                    </ul>
                </div>
                <div className="flex-1 bg-slate-900 p-8 rounded-3xl border border-slate-700">
                    <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Shadow Profile Generated</div>
                    <div className="space-y-3 font-mono text-green-400">
                        <div>["Impulsive_Shopper"]</div>
                        <div>["Lonely_Social_Need"]</div>
                        <div>["Bored_Dopamine_Risk"]</div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 'spy',
        title: 'STATION 2: THE SPY',
        render: () => (
            <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-center">
                <div className="flex-1 space-y-6">
                    <h2 className="text-4xl font-black text-green-400 uppercase">The Gaze Hunter</h2>
                    <p className="text-xl text-slate-300">It doesn't care who you are. It only cares <span className="text-white font-bold">where you look.</span></p>
                    <div className="bg-red-900/30 border border-red-500/30 p-6 rounded-2xl">
                        <h3 className="font-bold text-red-400 uppercase mb-2">The Discrimination Trap</h3>
                        <p className="text-slate-400">Needs to look away to think? <br />The AI labels you as <strong>"Disengaged / Broken."</strong></p>
                    </div>
                </div>
                <div className="flex-1 bg-black p-8 rounded-3xl border border-green-500/30 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,black_100%)] z-10" />
                    <Eye size={120} className="text-green-500 animate-pulse" />
                    <div className="absolute top-4 right-4 text-red-500 font-mono text-sm">REC ●</div>
                </div>
            </div>
        )
    },
    {
        id: 'trojan',
        title: 'STATION 3: THE TROJAN HORSE',
        render: () => (
            <div className="text-center max-w-4xl mx-auto space-y-8">
                <div className="w-32 h-32 bg-gradient-to-br from-red-600 to-orange-600 rounded-3xl flex items-center justify-center mx-auto rotate-3 shadow-2xl">
                    <Target size={64} className="text-white" />
                </div>
                <h2 className="text-5xl font-black uppercase text-white">The Cost of "Free"</h2>
                <div className="grid grid-cols-2 gap-8 text-left">
                    <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700">
                        <h3 className="text-xl font-bold text-slate-500 uppercase">What You Get</h3>
                        <p className="text-3xl font-black text-white mt-2">A High Score</p>
                    </div>
                    <div className="bg-red-900/20 p-8 rounded-2xl border border-red-600">
                        <h3 className="text-xl font-bold text-red-400 uppercase">What They Get</h3>
                        <p className="text-3xl font-black text-white mt-2">A Map of Your Brain</p>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 'verdict',
        title: 'THE FINAL VERDICT',
        render: () => (
            <div className="text-center max-w-4xl mx-auto space-y-12">
                <h2 className="text-6xl font-black uppercase italic tracking-tighter">Information Harvested</h2>
                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <div className="text-4xl mb-2">📸</div>
                        <div className="font-bold text-slate-400 uppercase">Face</div>
                    </div>
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <div className="text-4xl mb-2">👀</div>
                        <div className="font-bold text-slate-400 uppercase">Attention</div>
                    </div>
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                        <div className="text-4xl mb-2">🧠</div>
                        <div className="font-bold text-slate-400 uppercase">Decisions</div>
                    </div>
                </div>
                <div className="bg-green-600 text-white p-8 rounded-3xl shadow-2xl transform scale-110">
                    <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Your Market Value</div>
                    <div className="text-7xl font-black tabular-nums">$30.00</div>
                </div>
            </div>
        )
    },
    {
        id: 'question',
        title: 'THE BIG QUESTION',
        render: () => (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-12">
                <h2 className="text-5xl lg:text-7xl font-black uppercase italic tracking-tighter leading-none">
                    Who Owns Your <br /><span className="text-blue-500">Identity?</span>
                </h2>
                <div className="flex gap-8 text-2xl md:text-4xl font-bold uppercase text-slate-500">
                    <span className="hover:text-white transition-colors cursor-pointer">Is it You?</span>
                    <span className="text-slate-700">|</span>
                    <span className="hover:text-red-500 transition-colors cursor-pointer">The Algorithm?</span>
                </div>
            </div>
        )
    }
];

const WebDeck: React.FC = () => {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlide]);

    const nextSlide = () => {
        if (currentSlide < SLIDES.length - 1) {
            setDirection(1);
            setCurrentSlide(c => c + 1);
        }
    };

    const prevSlide = () => {
        if (currentSlide > 0) {
            setDirection(-1);
            setCurrentSlide(c => c - 1);
        }
    };

    return (
        <div className="h-screen w-screen bg-black text-white overflow-hidden relative flex flex-col">
            {/* Top Bar */}
            <div className="p-6 flex justify-between items-center z-50 bg-black/50 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
                        title="Back to Hub"
                    >
                        <Home size={24} />
                    </button>
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        SLIDE {currentSlide + 1} / {SLIDES.length}
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={prevSlide} disabled={currentSlide === 0} className="p-2 hover:bg-white/10 rounded-full disabled:opacity-30 transition-colors">
                        <ChevronLeft />
                    </button>
                    <button onClick={nextSlide} disabled={currentSlide === SLIDES.length - 1} className="p-2 hover:bg-white/10 rounded-full disabled:opacity-30 transition-colors">
                        <ChevronRight />
                    </button>
                </div>
            </div>

            {/* Main Slide Area */}
            <div className="flex-1 relative flex items-center justify-center p-8 lg:p-16">
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={currentSlide}
                        custom={direction}
                        initial={{ opacity: 0, x: direction * 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: direction * -100 }}
                        transition={{ duration: 0.5, ease: "anticipate" }}
                        className="w-full max-w-7xl"
                    >
                        <h2 className="text-sm font-black text-slate-600 uppercase tracking-[0.5em] mb-8 text-center">{SLIDES[currentSlide].title}</h2>
                        {SLIDES[currentSlide].render()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-slate-900 w-full">
                <motion.div
                    className="h-full bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
                />
            </div>
        </div>
    );
};

export default WebDeck;
