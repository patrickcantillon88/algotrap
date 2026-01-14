import React, { useState, useMemo, useEffect } from 'react';
import { Layout, RotateCcw, Clock, TrendingUp, Users, Shield, Terminal, Play, AlertTriangle, ArrowRight } from 'lucide-react';
import { IntroSequence } from '../../../components/IntroSequence';
import type { AlgorithmModule } from '../../../types/builder';
import { ModuleLibrary } from './components/ModuleLibrary';
import { PeerSetup } from './components/PeerSetup';
import { Reflection } from './components/Reflection';
// Tutorial component available for future use
import { BUILDER_MODULES } from '../../../data/builderModules';

// --- CONSTANTS ---
const GHOST_PROTOCOL_MODULES = [
    BUILDER_MODULES.find(m => m.id === 'inf_scroll')!,
    BUILDER_MODULES.find(m => m.id === 'clickbait')!,
    BUILDER_MODULES.find(m => m.id === 'auto_play')!,
    BUILDER_MODULES.find(m => m.id === 'notif_spam')!
].filter(Boolean); // Ensure they exist

export const Activity7 = () => {
    // MODES: INTRO -> PREDICT -> RUN_SIM -> BUILD -> SETUP_PEER -> REFLECT
    const [mode, setMode] = useState<'INTRO' | 'PREDICT' | 'RUN_SIM' | 'BUILD' | 'SETUP_PEER' | 'REFLECT'>('INTRO');

    // State
    const [selectedModules, setSelectedModules] = useState<AlgorithmModule[]>([]);
    const [sessionId, setSessionId] = useState<string>('');
    const [partnerFeedback, setPartnerFeedback] = useState<any>(null);

    // Narrative State
    const [simProgress, setSimProgress] = useState(0);

    // Init Session
    useEffect(() => {
        if (!sessionId) setSessionId(Math.random().toString(36).substring(7));
    }, []);

    // Effect: Listen for Feedback
    useEffect(() => {
        if (mode === 'SETUP_PEER') {
            const interval = setInterval(() => {
                const feedback = localStorage.getItem(`feedback_${sessionId}`);
                if (feedback) {
                    setPartnerFeedback(JSON.parse(feedback));
                    setMode('REFLECT');
                    clearInterval(interval);
                }
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [mode, sessionId]);

    // Metrics
    const metrics = useMemo(() => {
        return selectedModules.reduce((acc, mod) => ({
            revenue: acc.revenue + mod.revenueImpact,
            happiness: acc.happiness + mod.happinessImpact,
            retention: acc.retention + mod.retentionImpact,
            score: acc.score + mod.ethicalScore
        }), { revenue: 0, happiness: 50, retention: 10, score: 50 });
    }, [selectedModules]);

    // Handlers
    const handleAddModule = (module: AlgorithmModule) => {
        if (selectedModules.length >= 6) return;
        setSelectedModules([...selectedModules, module]);
    };

    const handleRemoveModule = (index: number) => {
        const newModules = [...selectedModules];
        newModules.splice(index, 1);
        setSelectedModules(newModules);
    };

    const startPeerTest = () => {
        localStorage.setItem(`algorithm_${sessionId}`, JSON.stringify({
            modules: selectedModules,
            metrics,
            sessionId
        }));
        localStorage.removeItem(`feedback_${sessionId}`);
        setMode('SETUP_PEER');
    };

    const handleStartMission = () => {
        setMode('PREDICT');
    };

    const handleRunSim = () => {
        setMode('RUN_SIM');
        // Simulate "Bad" outcome
        let p = 0;
        const interval = setInterval(() => {
            p += 1;
            setSimProgress(p);
            if (p >= 100) clearInterval(interval);
        }, 30);
    };

    const handleEnterBuilder = () => {
        // Pre-fill with BAD modules
        setSelectedModules([...GHOST_PROTOCOL_MODULES]);
        setMode('BUILD');
    };

    // --- RENDERERS ---



    const renderPredict = () => (
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-950">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                {/* Code Visualization */}
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-2xl animate-slide-up">
                    <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                        <Terminal size={16} className="text-purple-400" />
                        <span className="text-xs font-mono font-bold text-slate-400">GHOST_PROTOCOL.exe</span>
                    </div>
                    <div className="space-y-3 font-mono text-sm">
                        <div className="p-3 bg-red-900/10 border border-red-900/30 rounded text-red-300">
                            [1] MODULE: Infinite_Scroll
                        </div>
                        <div className="flex justify-center"><ArrowRight className="rotate-90 text-slate-600" size={16} /></div>
                        <div className="p-3 bg-red-900/10 border border-red-900/30 rounded text-red-300">
                            [2] MODULE: Aggressive_Capture
                        </div>
                        <div className="flex justify-center"><ArrowRight className="rotate-90 text-slate-600" size={16} /></div>
                        <div className="p-3 bg-red-900/10 border border-red-900/30 rounded text-red-300">
                            [3] MODULE: Auto_Play_Next
                        </div>
                    </div>
                </div>

                {/* Prediction Panel */}
                <div className="animate-slide-up delay-100">
                    <h2 className="text-2xl font-bold text-white mb-4">Predict the Outcome</h2>
                    <p className="text-slate-300 mb-6">
                        This is the code currently running on millions of devices.
                        <br />What happens to a user if this loop runs for 1 hour?
                    </p>

                    <button
                        onClick={handleRunSim}
                        className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-transform active:scale-95"
                    >
                        <Play fill="currentColor" /> RUN SIMULATION
                    </button>
                </div>
            </div>
        </div>
    );

    const renderRunSim = () => (
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-950 relative">
            <div className="text-center z-10">
                <div className="mb-8 relative">
                    <div className="w-32 h-32 rounded-full border-4 border-slate-700 flex items-center justify-center bg-slate-900">
                        <span className="text-4xl font-black text-white">{simProgress}%</span>
                    </div>
                    {simProgress < 100 ? (
                        <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-purple-500 border-b-transparent border-l-transparent animate-spin" />
                    ) : (
                        <AlertTriangle size={48} className="absolute -top-4 -right-4 text-red-500 animate-bounce" />
                    )}
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">
                    {simProgress < 100 ? 'Running Ghost Protocol...' : 'SIMULATION COMPLETE'}
                </h2>

                {simProgress === 100 && (
                    <div className="animate-fade-in mt-4">
                        <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl text-red-200 mb-6 font-mono text-sm">
                            &gt; USER RETENTION: EXTREME<br />
                            &gt; USER HAPPINESS: CRITICAL LOW<br />
                            &gt; STATUS: TRAPPED
                        </div>
                        <button
                            onClick={handleEnterBuilder}
                            className="bg-white text-slate-900 px-8 py-4 rounded-xl font-black text-lg hover:bg-slate-200 transition-colors"
                        >
                            OPEN CODE EDITOR
                        </button>
                    </div>
                )}
            </div>
        </div>
    );

    // --- MAIN BUILDER ---

    if (mode === 'INTRO') return (
        <IntroSequence
            title="Algorithm Builder: The Studio"
            onComplete={handleStartMission}
            slides={[
                {
                    title: "Role: Architect",
                    subtitle: "Welcome to Instatrap HQ",
                    icon: <Shield className="text-blue-500" size={40} />,
                    description: (
                        <div className="flex flex-col items-center gap-6 max-w-lg mx-auto">
                            <div className="font-mono text-xs text-blue-400 tracking-widest bg-blue-900/20 px-3 py-1 rounded border border-blue-500/30">
                                CASE FILE #734-ALPHA [JAMIE]
                            </div>
                            <div className="text-xl text-slate-300">
                                Your goal: Find the <span className="text-white font-bold">"SECURE YOUR GHOST"</span> protocol and rewrite the code.
                            </div>
                        </div>
                    ),
                    buttonText: "Start the Redesign",
                    color: "text-blue-500"
                },
                {
                    title: "The Challenge",
                    subtitle: "You must change the app settings to keep Jamie safe.",
                    description: (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 w-full max-w-5xl">
                            {/* Revenue Card */}
                            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center shadow-xl">
                                <div className="w-14 h-14 bg-green-900/30 text-green-400 rounded-xl flex items-center justify-center mb-4 border border-green-500/20">
                                    <TrendingUp size={28} />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Money</h3>
                                <p className="text-slate-400 text-sm mb-4">The app needs to make cash.</p>
                                <div className="text-green-400 text-xs font-bold font-mono bg-green-900/20 px-3 py-1 rounded border border-green-500/20 w-full">
                                    Goal: Show more Ads.
                                </div>
                            </div>

                            {/* Retention Card */}
                            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center shadow-xl">
                                <div className="w-14 h-14 bg-orange-900/30 text-orange-400 rounded-xl flex items-center justify-center mb-4 border border-orange-500/20">
                                    <Users size={28} />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Screen Time</h3>
                                <p className="text-slate-400 text-sm mb-4">Keep people watching.</p>
                                <div className="text-orange-400 text-xs font-bold font-mono bg-orange-900/20 px-3 py-1 rounded border border-orange-500/20 w-full">
                                    Goal: Never stop scrolling.
                                </div>
                            </div>

                            {/* Fairness Card */}
                            <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center shadow-xl">
                                <div className="w-14 h-14 bg-blue-900/30 text-blue-400 rounded-xl flex items-center justify-center mb-4 border border-blue-500/20">
                                    <Shield size={28} />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-2">Safety</h3>
                                <p className="text-slate-400 text-sm mb-4">Protect the users.</p>
                                <div className="text-blue-400 text-xs font-bold font-mono bg-blue-900/20 px-3 py-1 rounded border border-blue-500/20 w-full">
                                    Goal: Stop the bad things.
                                </div>
                            </div>
                        </div>
                    ),
                    buttonText: "Open the Tools",
                    color: "text-white"
                }
            ]}
        />
    );
    if (mode === 'PREDICT') return renderPredict();
    if (mode === 'RUN_SIM') return renderRunSim();

    // Standard Builder UI for BUILD/SETUP/REFLECT
    return (
        <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden">
            {/* HEADER */}
            <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 z-20 shadow-xl">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/20">
                        <Layout size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg leading-none tracking-tight">Design Studio</h1>
                        <span className="text-xs text-slate-400">Rewrite the protocol.</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* METRICS DASHBOARD */}
                    <div className="hidden md:flex gap-6 text-xs font-mono bg-slate-950/50 px-6 py-2 rounded-lg border border-slate-800 shadow-inner">
                        <div className="flex flex-col items-center min-w-[60px]">
                            <span className="text-slate-500 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1"><TrendingUp size={10} /> Revenue</span>
                            <span className="font-bold text-green-400 text-sm tracking-tight">${metrics.revenue.toFixed(2)}<span className="text-[10px] text-green-400/50">/user</span></span>
                        </div>
                        <div className="w-px bg-slate-800"></div>
                        <div className="flex flex-col items-center min-w-[60px]">
                            <span className="text-slate-500 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1"><Clock size={10} /> Retention</span>
                            <span className="font-bold text-orange-400 text-sm tracking-tight">{metrics.retention}m</span>
                        </div>
                        <div className="w-px bg-slate-800"></div>
                        <div className="flex flex-col items-center min-w-[60px]">
                            <span className="text-slate-500 uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1"><Shield size={10} /> Ethics</span>
                            <span className={`font-bold text-sm tracking-tight ${metrics.score >= 50 ? 'text-blue-400' : 'text-red-400'}`}>
                                {metrics.score}/100
                            </span>
                        </div>
                    </div>

                    <button
                        disabled={selectedModules.length === 0}
                        onClick={startPeerTest}
                        className={`
                            px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95
                            ${selectedModules.length > 0
                                ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg hover:shadow-indigo-500/25 border border-indigo-400/20'
                                : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-transparent'}
                        `}
                    >
                        <Users size={18} />
                        TEST WITH PARTNER
                    </button>
                </div>
            </header>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex overflow-hidden relative">

                {mode === 'SETUP_PEER' && (
                    <PeerSetup
                        sessionId={sessionId}
                        onCancel={() => setMode('BUILD')}
                    />
                )}

                {mode === 'REFLECT' && partnerFeedback && (
                    <Reflection
                        partnerFeedback={partnerFeedback}
                        metrics={metrics}
                        onComplete={() => {
                            setMode('BUILD');
                            setPartnerFeedback(null);
                        }}
                    />
                )}

                {/* CANVAS AREA */}
                <div className="flex-1 bg-slate-950 relative overflow-y-auto overflow-x-hidden flex flex-col bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
                    {/* Background Grid */}
                    <div className="absolute inset-0 opacity-5"
                        style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
                    </div>

                    <div className="flex-1 flex flex-col items-center py-12 min-h-max">

                        {/* INSTRUCTION BANNER */}
                        <div className="mb-8 bg-indigo-900/20 border border-indigo-500/30 px-6 py-4 rounded-xl max-w-lg text-center backdrop-blur-sm z-20">
                            <h3 className="text-indigo-300 font-bold text-sm uppercase mb-1">Architect's Task</h3>
                            <p className="text-slate-300 text-sm">
                                The code below is the "Ghost Protocol". <br />
                                <span className="text-white font-bold">Delete the harmful red modules</span> and replace them with ethical ones from the library.
                            </p>
                        </div>

                        {/* ALGORTHM FLOW VISUALIZATION */}
                        <div className="flex flex-col items-center gap-2 relative z-10 w-full max-w-md">

                            {/* Start Node */}
                            <div className="flex items-center gap-4 w-full opacity-70">
                                <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center shadow-xl z-10 shrink-0">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                                </div>
                                <div className="h-0.5 flex-1 bg-slate-800"></div>
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/80 px-2 py-1 rounded">User Enters</span>
                            </div>

                            <div className="h-8 w-1 bg-slate-800 rounded-full ml-6 self-start transform translate-x-[11px] opacity-50"></div>

                            {/* Slots */}
                            {Array.from({ length: 6 }).map((_, i) => {
                                const module = selectedModules[i];
                                return (
                                    <React.Fragment key={i}>
                                        <div className="w-full flex items-center gap-4">
                                            <button
                                                onClick={() => module && handleRemoveModule(i)}
                                                className={`
                                                    relative w-full h-20 rounded-xl border-2 flex items-center text-left transition-all duration-300 group
                                                    ${module
                                                        ? 'bg-slate-900 border-slate-700 shadow-xl hover:border-red-500/50 hover:shadow-red-900/20'
                                                        : 'bg-slate-900/30 border-dashed border-slate-800/50 hover:border-indigo-500/30 hover:bg-slate-800/40'}
                                                `}
                                            >
                                                {module ? (
                                                    <div className="flex h-full w-full relative overflow-hidden items-center pl-3">
                                                        <div className={`absolute top-0 bottom-0 left-0 w-1.5 
                                                            ${module.type === 'CAPTURE' ? 'bg-purple-500' : ''}
                                                            ${module.type === 'ENGAGE' ? 'bg-orange-500' : ''}
                                                            ${module.type === 'MONETIZE' ? 'bg-green-500' : ''}
                                                            ${module.type === 'ETHICS' ? 'bg-blue-500' : ''}
                                                        `}></div>
                                                        <div className="flex-1 px-3 py-2">
                                                            <div className="flex justify-between items-center mb-1">
                                                                <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-full
                                                                    ${module.type === 'CAPTURE' ? 'bg-purple-500/10 text-purple-400' : ''}
                                                                    ${module.type === 'ENGAGE' ? 'bg-orange-500/10 text-orange-400' : ''}
                                                                    ${module.type === 'MONETIZE' ? 'bg-green-500/10 text-green-400' : ''}
                                                                    ${module.type === 'ETHICS' ? 'bg-blue-500/10 text-blue-400' : ''}
                                                                `}>
                                                                    {module.type}
                                                                </span>
                                                            </div>
                                                            <h3 className="font-bold text-white text-sm leading-tight">{module.label}</h3>
                                                        </div>
                                                        <div className="absolute inset-0 bg-red-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm z-20">
                                                            <RotateCcw size={16} className="text-white" />
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-center w-full h-full text-slate-700 group-hover:text-indigo-400 transition-colors gap-3">
                                                        <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-lg">+</div>
                                                        <span className="text-xs font-bold uppercase tracking-wider">Add Block</span>
                                                    </div>
                                                )}
                                            </button>
                                        </div>
                                        {i < 5 && <div className="h-6 w-1 bg-slate-800 rounded-full ml-6 self-start transform translate-x-[11px] opacity-50"></div>}
                                    </React.Fragment>
                                )
                            })}

                            <div className="h-8 w-1 bg-slate-800 rounded-full ml-6 self-start transform translate-x-[11px] opacity-50"></div>

                            <div className="flex items-center gap-4 w-full opacity-70">
                                <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center shadow-xl shrink-0">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                </div>
                                <div className="h-0.5 flex-1 bg-slate-800"></div>
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/80 px-2 py-1 rounded">Exit</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* MODULE LIBRARY SIDEBAR */}
                <ModuleLibrary onAdd={handleAddModule} />
            </div>
        </div>
    );
};
