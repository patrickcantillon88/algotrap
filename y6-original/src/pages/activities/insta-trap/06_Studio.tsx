import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, TrendingUp, Shield, Rocket, RotateCcw, Plus, X, Play, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import { InstaTrapLayout } from './layout';
import { useSession } from '../../../context/SessionContext';
import type { AlgorithmModule } from '../../../types/builder';
import { BUILDER_MODULES } from '../../../data/builderModules';
import DemoFeed from './components/DemoFeed';
import { useBiometrics } from '../../../hooks/useBiometrics';

// NOTE: PeerSetup and Reflection are replaced by the simplified flow, 
// but we keep the imports/components if needed for future or we can inline the bridge content.
// For this refactor, we are inlining the "BRIDGE" content directly into the main component.

export const BuilderStudio = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { recordBuilderResult } = useSession();

    // Core Application State
    const [status, setStatus] = useState<'INTRO' | 'BUILD' | 'TESTING' | 'RESULTS' | 'REFLECT' | 'BRIDGE'>('INTRO');
    const [selectedModules, setSelectedModules] = useState<(AlgorithmModule | null)[]>([null, null, null]);
    const [activeSlot, setActiveSlot] = useState<number | null>(null); // For the picker modal

    // Legacy params support
    const modeParam = searchParams.get('mode');
    useEffect(() => {
        if (modeParam === 'BRIDGE') setStatus('BRIDGE');
        else if (status === 'INTRO' && !modeParam) setStatus('INTRO');
    }, [modeParam]);

    const sessionId = searchParams.get('sessionId') || '';
    const setSessionId = (newId: string) => {
        const params = new URLSearchParams(searchParams);
        params.set('sessionId', newId);
        setSearchParams(params);
    };

    useEffect(() => {
        if (!sessionId) setSessionId(Math.random().toString(36).substring(7));
    }, [sessionId]);

    // Biometrics (Background noise)
    const { start: startTracking } = useBiometrics({
        enabled: { gaze: true, blinks: true, headTilt: true, fidget: false }
    });

    useEffect(() => { startTracking(); }, [startTracking]);

    const metrics = useMemo(() => {
        const activeModules = selectedModules.filter(m => m !== null) as AlgorithmModule[];
        return activeModules.reduce((acc, mod) => ({
            revenue: acc.revenue + mod.revenueImpact,
            retention: acc.retention + mod.retentionImpact,
            score: acc.score + mod.ethicalScore
        }), { revenue: 0, retention: 660, score: 0 });
    }, [selectedModules]);

    const handleAddModule = (module: AlgorithmModule) => {
        if (activeSlot === null) return;
        const newModules = [...selectedModules];
        newModules[activeSlot] = module;
        setSelectedModules(newModules);
        setActiveSlot(null); // Close picker
    };

    const handleRemoveModule = (index: number) => {
        const newModules = [...selectedModules];
        newModules[index] = null;
        setSelectedModules(newModules);
    };

    const startSimulation = () => {
        setStatus('TESTING');
    };

    const finishSimulation = () => {
        recordBuilderResult(
            { engagement: (metrics.revenue + metrics.retention) / 2, ethics: metrics.score },
            selectedModules.filter(m => m !== null).map(m => m!.label),
            "Studio Design"
        );
        setStatus('RESULTS');
    };

    const hasModules = selectedModules.some(m => m !== null);

    return (
        <InstaTrapLayout title="Architect Studio" subtitle="Redesign for Fairness." currentStation={12} color="bg-slate-950">

            {/* === INTRO MODAL === */}
            {status === 'INTRO' && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-12 max-w-3xl w-full shadow-2xl relative overflow-hidden text-center space-y-8 animate-fade-in-up">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500"></div>

                        <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center text-5xl mx-auto shadow-xl ring-4 ring-slate-800">👷‍♂️</div>

                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Final Mission</h3>
                            <h1 className="text-4xl md:text-5xl font-black text-white">Project: The Redesign</h1>
                            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                                You are the Architect now. Your goal is to move the sliders toward <strong className="text-blue-400">Fairness</strong>.
                                <br />
                                Can you tweak the code so the algorithm realizes it was just a sibling's mistake?
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">1</div>
                                <span className="text-slate-400 text-sm">Tap empty slots</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">2</div>
                                <span className="text-slate-400 text-sm">Select modules</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-sm">3</div>
                                <span className="text-slate-400 text-sm">Test for Fairness</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setStatus('BUILD')}
                            className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95 text-lg flex items-center justify-center gap-2"
                        >
                            <Rocket size={20} /> START BUILDING
                        </button>
                    </div>
                </div>
            )}

            {/* === MODULE PICKER MODAL === */}
            {activeSlot !== null && (
                <div className="absolute inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveSlot(null)}>
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden flex flex-col shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
                        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900 z-10">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <Plus size={24} className="text-blue-500" /> Select Module for Slot {activeSlot + 1}
                            </h2>
                            <button onClick={() => setActiveSlot(null)} className="p-2 hover:bg-slate-800 rounded-full text-slate-500 hover:text-white transition-colors"><X size={20} /></button>
                        </div>
                        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 custom-scrollbar">
                            {BUILDER_MODULES.map(module => (
                                <button
                                    key={module.id}
                                    onClick={() => handleAddModule(module)}
                                    className="text-left bg-slate-800/50 hover:bg-slate-800 p-4 rounded-xl border border-slate-700 hover:border-blue-500 transition-all group relative overflow-hidden flex flex-col gap-3 h-full"
                                >
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl
                                        ${module.type === 'CAPTURE' ? 'bg-purple-900/30 text-purple-400' : ''}
                                        ${module.type === 'ENGAGE' ? 'bg-orange-900/30 text-orange-400' : ''}
                                        ${module.type === 'MONETIZE' ? 'bg-green-900/30 text-green-400' : ''}
                                        ${module.type === 'ETHICS' ? 'bg-blue-900/30 text-blue-400' : ''}
                                    `}>
                                        {module.type === 'CAPTURE' && '🎣'}
                                        {module.type === 'ENGAGE' && '🔥'}
                                        {module.type === 'MONETIZE' && '💸'}
                                        {module.type === 'ETHICS' && '🛡️'}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-white text-lg">{module.label}</h3>
                                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{module.description}</p>
                                    </div>
                                    <div className="mt-auto pt-3 border-t border-slate-700/50 flex gap-2 text-[10px] font-mono uppercase">
                                        {module.ethicalScore > 0 ? <span className="text-blue-400">Good Ethics</span> : <span className="text-red-400">Bad Ethics</span>}
                                        <span className="text-slate-600">•</span>
                                        <span className="text-slate-400">{module.type}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* === MAIN UI (BUILD PHASE) === */}
            <div className="h-full flex flex-col bg-slate-950 text-white font-sans overflow-hidden relative">

                {/* METRICS HEADER */}
                <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-center gap-8 md:gap-16 shrink-0 z-20 shadow-lg">
                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><TrendingUp size={12} /> Revenue</span>
                        <span className="font-mono text-xl font-black text-green-400">${metrics.revenue}k</span>
                    </div>
                    <div className="w-px h-8 bg-slate-800"></div>
                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Clock size={12} /> Retention</span>
                        <span className="font-mono text-xl font-black text-orange-400">{metrics.retention}m</span>
                    </div>
                    <div className="w-px h-8 bg-slate-800"></div>
                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Shield size={12} /> Fairness</span>
                        <span className={`font-mono text-xl font-black ${metrics.score >= 30 ? 'text-blue-400' : 'text-red-500'}`}>{metrics.score}/100</span>
                    </div>
                </div>

                {/* BUILDER CANVAS */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col items-center">
                    <div className="max-w-4xl w-full space-y-8">

                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-sm border border-slate-700">1</span>
                                Build Pipeline
                            </h2>
                            <button onClick={() => setSelectedModules([null, null, null])} className="text-xs text-slate-500 hover:text-red-400 flex items-center gap-1 transition-colors">
                                <RotateCcw size={12} /> Reset
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[0, 1, 2].map(index => {
                                const module = selectedModules[index];
                                return (
                                    <div key={index} className="aspect-[3/4] rounded-2xl relative group">
                                        {module ? (
                                            <div className="absolute inset-0 bg-slate-900 border-2 border-slate-700 rounded-2xl p-6 flex flex-col shadow-xl hover:border-blue-500/50 transition-colors">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl
                                                        ${module.type === 'CAPTURE' ? 'bg-purple-900/30' : ''}
                                                        ${module.type === 'ENGAGE' ? 'bg-orange-900/30' : ''}
                                                        ${module.type === 'MONETIZE' ? 'bg-green-900/30' : ''}
                                                        ${module.type === 'ETHICS' ? 'bg-blue-900/30' : ''}
                                                    `}>
                                                        {module.type === 'CAPTURE' && '🎣'}
                                                        {module.type === 'ENGAGE' && '🔥'}
                                                        {module.type === 'MONETIZE' && '💸'}
                                                        {module.type === 'ETHICS' && '🛡️'}
                                                    </div>
                                                    <button onClick={() => handleRemoveModule(index)} className="text-slate-600 hover:text-red-400 transition-colors bg-slate-950 p-2 rounded-full"><X size={16} /></button>
                                                </div>
                                                <div className="flex-1">
                                                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full
                                                        ${module.type === 'CAPTURE' ? 'text-purple-400 bg-purple-900/20' : ''}
                                                        ${module.type === 'ENGAGE' ? 'text-orange-400 bg-orange-900/20' : ''}
                                                        ${module.type === 'MONETIZE' ? 'text-green-400 bg-green-900/20' : ''}
                                                        ${module.type === 'ETHICS' ? 'text-blue-400 bg-blue-900/20' : ''}
                                                    `}>{module.type}</span>
                                                    <h3 className="font-bold text-white text-xl mt-3 leading-tight">{module.label}</h3>
                                                    <p className="text-xs text-slate-400 mt-2 line-clamp-3">{module.description}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setActiveSlot(index)}
                                                className="absolute inset-0 bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-slate-900/50 hover:border-blue-500/50 hover:scale-[1.02] transition-all group"
                                            >
                                                <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:border-blue-500/50 transition-colors shadow-xl">
                                                    <Plus size={24} className="text-slate-600 group-hover:text-blue-400" />
                                                </div>
                                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest group-hover:text-blue-400">Add Module</span>
                                            </button>
                                        )}
                                        <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-mono text-slate-500 z-10 w-fit px-2">
                                            Step {index + 1}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                </div>

                {/* FOOTER ACTIONS */}
                <div className="p-6 border-t border-slate-800 bg-slate-900 flex justify-center pb-8">
                    <button
                        disabled={!hasModules}
                        onClick={startSimulation}
                        className={`
                            px-12 py-4 rounded-full font-black text-xl flex items-center gap-3 shadow-2xl transition-all transform
                            ${hasModules
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-105 active:scale-95'
                                : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                            }
                        `}
                    >
                        {hasModules ? (
                            <><Play size={24} fill="currentColor" /> TEST CONFIGURATION</>
                        ) : (
                            <><Lock size={20} /> ADD MODULES TO START</>
                        )}
                    </button>
                </div>
            </div>

            {/* === SIMULATION OVERLAY === */}
            {status === 'TESTING' && (
                <div className="absolute inset-0 z-50 bg-slate-950">
                    <DemoFeed selectedModules={selectedModules} onComplete={finishSimulation} />
                </div>
            )}

            {/* === RESULTS / SUCCESS === */}
            {status === 'RESULTS' && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900 rounded-3xl border border-slate-800 max-w-2xl w-full relative overflow-hidden animate-scale-in">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-3xl rounded-full pointer-events-none"></div>

                        <div className="w-32 h-32 rounded-full bg-blue-900/20 border-4 border-blue-500 flex items-center justify-center text-6xl mb-4 shadow-[0_0_50px_rgba(59,130,246,0.3)] animate-bounce">
                            <CheckCircle2 size={64} className="text-blue-500" />
                        </div>
                        <div className="space-y-4">
                            <div className="text-xs font-bold text-blue-500 uppercase tracking-widest">Simulation Complete</div>
                            <h2 className="text-4xl font-black text-white">Metrics Analyzed</h2>
                            <p className="text-lg text-slate-300">
                                You achieved a Fairness Score of <span className="text-white font-bold text-2xl">{metrics.score}/100</span>.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 w-full max-w-md bg-slate-950 p-4 rounded-xl border border-slate-800">
                            <div>
                                <div className="text-[10px] text-slate-500 uppercase font-bold">Revenue</div>
                                <div className="text-2xl font-mono text-green-400 font-bold">${metrics.revenue}k</div>
                            </div>
                            <div>
                                <div className="text-[10px] text-slate-500 uppercase font-bold">Retention</div>
                                <div className="text-2xl font-mono text-orange-400 font-bold">{metrics.retention}m</div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => setStatus('BUILD')}
                                className="px-6 py-3 rounded-full font-bold text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 transition-colors"
                            >
                                Tweaked Again
                            </button>
                            <button
                                onClick={() => setStatus('REFLECT')}
                                className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-3 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                            >
                                CONTINUE <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* === REFLECTION & BRIDGE === */}
            {(status === 'REFLECT' || status === 'BRIDGE') && (
                <div className="absolute inset-0 z-50 bg-slate-950 flex flex-col">
                    <div className="absolute inset-0 z-[60] bg-slate-950 flex items-center justify-center p-4">
                        <div className="max-w-4xl w-full bg-gradient-to-br from-blue-900 to-purple-900 rounded-[2rem] p-8 lg:p-12 text-white shadow-2xl relative overflow-hidden border border-white/10 animate-fade-in">
                            <div className="absolute top-0 right-0 p-8 opacity-10"><Rocket size={200} /></div>
                            <h2 className="text-4xl lg:text-5xl font-black mb-6">But wait...</h2>
                            <div className="space-y-6 text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl">
                                <p>The algorithm you just built tracked Jamie's <span className="text-orange-400 font-bold">CLICKS</span>.</p>
                                <p>But what if I told you that real companies don't just track clicks?</p>
                                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/5 space-y-4">
                                    <p className="text-2xl font-black text-white flex items-center gap-2">They track <span className="text-red-500 underline decoration-solid">THIS</span>:</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg font-medium">
                                        <div className="flex items-center gap-2">✅ <span className="text-slate-300">Your facial expressions</span></div>
                                        <div className="flex items-center gap-2">✅ <span className="text-slate-300">Where your eyes look</span></div>
                                        <div className="flex items-center gap-2">✅ <span className="text-slate-300">Your emotional state</span></div>
                                        <div className="flex items-center gap-2">✅ <span className="text-slate-300">If you're stressed</span></div>
                                    </div>
                                </div>
                                <p className="text-yellow-400 font-bold">Tomorrow, you'll experience what it feels like when an algorithm watches YOUR FACE.</p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 mt-10">
                                <button
                                    onClick={() => (window.location.href = '/lesson2/briefing')}
                                    className="bg-white text-blue-900 px-8 py-4 rounded-full font-black text-xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-xl"
                                >
                                    Start Lesson 2 <ChevronRight size={24} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </InstaTrapLayout>
    );
};
