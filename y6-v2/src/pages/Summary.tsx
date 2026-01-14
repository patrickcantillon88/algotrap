import React from 'react';
import { motion } from 'framer-motion';
import {
    Shield,
    Brain,
    Share2,
    RotateCcw,
    Lock,
    AlertTriangle,
} from 'lucide-react';
import { Noise } from '../components/effects/Noise';

import { useSession } from '../context/SessionContext';
import sessionService from '../services/sessionService';

const Summary: React.FC = () => {
    const { session, resetSession } = useSession();

    if (!session) {
        return (
            <div className="min-h-full bg-slate-950 text-white flex items-center justify-center p-8">
                <div className="text-center space-y-4">
                    <AlertTriangle className="text-red-500 mx-auto" size={48} />
                    <h2 className="text-2xl font-black uppercase">No Active Session Data</h2>
                    <p className="text-slate-400">Please start the lesson to generate your personal report.</p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="bg-white text-slate-900 px-6 py-2 rounded-xl font-bold"
                    >
                        GO TO INTRO
                    </button>
                </div>
            </div>
        );
    }

    const { totals, stations, builder } = session;
    const grade = sessionService.getPrivacyGrade(totals.privacyScore);


    const shadowProfile = totals.biometricScans > 0 && stations.station1.shadowProfile ? [
        { label: 'Impulsivity', value: Math.round(stations.station1.shadowProfile.impulsivity), color: 'text-red-400', barCol: 'bg-red-500' },
        { label: 'Loneliness', value: Math.round(stations.station1.shadowProfile.loneliness), color: 'text-orange-400', barCol: 'bg-orange-500' },
        { label: 'Status Seeking', value: Math.round(stations.station1.shadowProfile.statusSeeking), color: 'text-yellow-400', barCol: 'bg-yellow-500' },
    ] : [
        { label: 'Gaze Pattern', value: 0, color: 'text-slate-500', barCol: 'bg-slate-700' },
        { label: 'Emotion Depth', value: 0, color: 'text-slate-500', barCol: 'bg-slate-700' },
        { label: 'Social Vulnerability', value: 0, color: 'text-slate-500', barCol: 'bg-slate-700' },
    ];

    return (
        <div className="min-h-full bg-slate-950 text-white font-sans selection:bg-purple-500/30 overflow-x-hidden relative">
            <Noise patternAlpha={5} />

            {/* Background Glows */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
            </div>

            <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 lg:py-20 space-y-16">

                {/* Header */}
                <header className="text-center space-y-6 animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 backdrop-blur-md text-xs font-black uppercase tracking-[0.2em] text-red-400">
                        <Lock size={12} className="text-red-500" /> Surveillance Complete
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none">
                        Flux Corp <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                            Final Verdict
                        </span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-slate-400 font-medium text-lg leading-relaxed">
                        While you were busy saving Jamie, <strong className="text-white">we were watching you.</strong> <br />
                        Here is the <span className="text-red-400 font-bold uppercase">Concrete Data</span> you left behind.
                    </p>
                </header>

                {/* The "Card" Container */}
                <section className="bg-slate-900/40 backdrop-blur-2xl border border-white/5 rounded-[3rem] p-8 lg:p-16 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                        <Shield size={200} />
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        <div className="md:col-span-4 bg-green-500/10 border border-green-500/30 p-8 rounded-3xl flex flex-col items-center justify-center text-center mb-8">
                            <div className="text-sm font-bold uppercase tracking-widest text-green-400 mb-2">Your Data Market Value</div>
                            <div className="text-6xl md:text-7xl font-black text-white tabular-nums tracking-tighter">
                                ${(totals.biometricScans * 0.50 + totals.dataPointsCaptured * 0.10 + builder.engagementScore * 0.25).toFixed(2)}
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-black/40 p-6 rounded-3xl border border-white/5 text-center"
                        >
                            <div className="text-2xl mb-2">📸</div>
                            <div className="text-3xl font-black text-white">{totals.biometricScans}</div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Face Scans</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-black/40 p-6 rounded-3xl border border-white/5 text-center"
                        >
                            <div className="text-2xl mb-2">🖱️</div>
                            <div className="text-3xl font-black text-white">{totals.dataPointsCaptured}</div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Clicks Tracked</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-black/40 p-6 rounded-3xl border border-white/5 text-center"
                        >
                            <div className="text-2xl mb-2">🎯</div>
                            <div className="text-3xl font-black text-white">{Math.round(builder.engagementScore)}%</div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Engagement</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-red-500/10 p-6 rounded-3xl border border-red-500/20 text-center"
                        >
                            <div className="text-2xl mb-2">🔐</div>
                            <div className="text-3xl font-black text-red-400">{grade}</div>
                            <div className="text-[10px] font-bold text-red-500/50 uppercase tracking-widest mt-1">Privacy Grade</div>
                        </motion.div>
                    </div>

                    {/* Shadow Profile Section */}
                    <div className="space-y-8 mb-16">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center text-purple-400">
                                <Brain size={20} />
                            </div>
                            <h3 className="text-xl font-black uppercase tracking-tight italic">Your Shadow Profile</h3>
                        </div>

                        <div className="space-y-6 max-w-2xl">
                            {shadowProfile.map((trait, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                                        <span className="text-slate-400">{trait.label}</span>
                                        <span className={trait.color}>{trait.value}% → HIGH RISK</span>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${trait.value}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, ease: "easeOut", delay: i * 0.2 }}
                                            className={`h-full ${trait.barCol}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-slate-500 italic max-w-xl">
                            *This profile was inferred from your biometric data in 0.002s. It is now targetable by third-party advertisers.
                        </p>
                    </div>

                    {/* Reflection Prompt */}
                    <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
                        <div className="flex items-center gap-2">
                            <AlertTriangle size={20} className="text-yellow-500" />
                            <h4 className="font-black uppercase text-xs tracking-[0.2em] text-yellow-500">The Big Reflection</h4>
                        </div>
                        <p className="text-2xl lg:text-3xl font-black italic tracking-tight leading-snug">
                            "If the algorithm treats a sibling's accidental click as 'truth,' what else is it getting wrong about you?"
                        </p>
                        <div className="pt-4 flex flex-col sm:flex-row gap-4">
                            <button className="flex-1 bg-white text-slate-900 py-4 rounded-xl font-black flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                                <Share2 size={18} /> DOWNLOAD CARD
                            </button>
                            <button
                                onClick={resetSession}
                                className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-xl font-black flex items-center justify-center gap-2"
                            >
                                <RotateCcw size={18} /> RESET SESSION
                            </button>
                        </div>
                    </div>
                </section>

                {/* Footer Message */}
                <footer className="text-center space-y-8 pb-20">
                    <div className="h-px w-20 bg-slate-800 mx-auto" />
                    <p className="max-w-xl mx-auto text-slate-400 font-medium italic">
                        "Now that you've been the Victim AND the Builder, what kind of digital world will you choose to participate in?"
                    </p>
                    <div className="flex flex-col items-center gap-4">
                        <p className="text-xl md:text-3xl font-black text-white uppercase italic tracking-tighter max-w-3xl leading-tight">
                            "When the service is free, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">YOU</span> are the product being sold."
                        </p>
                        <div className="flex justify-center gap-8 text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mt-8">
                            <span>Logic</span>
                            <span className="text-red-900">•</span>
                            <span>Fairness</span>
                            <span className="text-red-900">•</span>
                            <span>Humanity</span>
                        </div>
                    </div>
                </footer>

            </main>
        </div>
    );
};

export default Summary;
