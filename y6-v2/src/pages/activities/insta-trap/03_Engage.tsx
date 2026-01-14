import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, MousePointer, Bell, CheckCircle2, Play } from 'lucide-react';
import { InstaTrapLayout } from './layout';
import { ScrollExperience } from './components/Simulations';

export const ModuleEngage = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'INTRO' | 'TESTING' | 'PROFILE_REVIEW' | 'UNLOCKED'>('INTRO');
    const [stats, setStats] = useState({ time: 0, pixels: 0, dopamine: 0 });
    const [log, setLog] = useState<string[]>([]);

    const handleUpdate = (event: any) => {
        if (event.event === "pulse") {
            setStats(s => ({ ...s, time: s.time + 1 }));
        }
        if (event.event === "scroll") {
            setStats(s => ({ ...s, pixels: Math.max(s.pixels, event.distance) }));
        }
        if (event.event === "load_more") {
            setStats(s => ({ ...s, dopamine: s.dopamine + 1 }));
            setLog(prev => [`[${new Date().toLocaleTimeString()}] INJECTION: New Content Loaded`, ...prev.slice(0, 4)]);
        }
    };

    return (
        <InstaTrapLayout title="Department: Addiction Design" subtitle="Never let them leave." currentStation={9} color="bg-slate-900">

            {(status === 'INTRO' || status === 'TESTING' || status === 'PROFILE_REVIEW' || status === 'UNLOCKED') && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="flex w-full max-w-6xl h-[700px] bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">

                        {/* LEFT: SIMULATOR OR REPORT */}
                        <div className="w-1/2 border-r border-slate-800 bg-slate-950 flex flex-col relative transition-all">
                            {status === 'TESTING' ? (
                                <>
                                    <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Infinity Scroll v1.0</span>
                                        <div className="flex gap-2 text-[10px] font-mono text-slate-400">
                                            <span>Session: Active</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-hidden relative">
                                        <ScrollExperience
                                            onUpdate={handleUpdate}
                                            onComplete={() => setStatus('PROFILE_REVIEW')}
                                        />
                                    </div>
                                </>
                            ) : status === 'INTRO' ? (
                                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900">
                                    <div className="w-32 h-32 rounded-full bg-orange-500/10 border-2 border-orange-500/50 flex items-center justify-center text-6xl mb-4 shadow-[0_0_40px_rgba(249,115,22,0.3)] animate-pulse">
                                        ♾️
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prototype #02</div>
                                        <h2 className="text-4xl font-black text-white">Infinite Scroll</h2>
                                        <p className="text-lg text-slate-300">
                                            Automatically load new content forever. <br />
                                            <span className="text-orange-400">Removes the "choice" to stop.</span>
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setStatus('TESTING')}
                                        className="bg-orange-600 hover:bg-orange-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                                    >
                                        <Play size={20} fill="currentColor" /> LAUNCH PROTOTYPE
                                    </button>
                                </div>
                            ) : status === 'UNLOCKED' ? (
                                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900">
                                    <div className="w-32 h-32 rounded-full bg-green-500/20 border-4 border-green-500 flex items-center justify-center text-6xl mb-4 shadow-[0_0_50px_rgba(34,197,94,0.4)] animate-scale-in">
                                        <CheckCircle2 size={64} className="text-green-500" />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-green-500 uppercase tracking-widest">System Update</div>
                                        <h2 className="text-4xl font-black text-white">Module Configured</h2>
                                        <p className="text-lg text-slate-300">
                                            <span className="text-orange-400 font-bold">Infinite Scroll</span> has been added to your toolkit.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate('/activity/pipeline?step=2')}
                                        className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                                    >
                                        CONTINUE <ArrowRight size={20} />
                                    </button>
                                </div>
                            ) : (
                                <div className="p-8 flex flex-col items-center justify-center h-full space-y-8 bg-gradient-to-br from-slate-900 to-slate-800 animate-fade-in text-center">
                                    <div className="space-y-2">
                                        <div className="w-24 h-24 bg-orange-500 rounded-full mx-auto flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(249,115,22,0.5)] animate-pulse">
                                            😵‍💫
                                        </div>
                                        <h2 className="text-3xl font-black text-white">Engagement Report</h2>
                                        <p className="text-slate-400">The user couldn't stop.</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Time Wasted</div>
                                            <div className="text-2xl font-mono font-black text-white">{stats.time}s</div>
                                            <div className="text-[10px] text-slate-600">Avg user: 2.5 hours</div>
                                        </div>
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Distance</div>
                                            <div className="text-2xl font-mono font-black text-orange-400">{Math.floor(stats.pixels / 100)}m</div>
                                            <div className="text-[10px] text-slate-600">Height of Eiffel Tower</div>
                                        </div>
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 col-span-2">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Dopamine Injections</div>
                                            <div className="text-2xl font-mono font-black text-green-400">{stats.dopamine} Hits</div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setStatus('UNLOCKED')}
                                        className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-3 rounded-full font-bold shadow-lg animate-bounce"
                                    >
                                        Add to Toolkit
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* RIGHT: LIVE METRICS */}
                        <div className="w-1/2 bg-slate-900 p-8 flex flex-col font-mono border-l border-slate-800">
                            <h3 className="text-orange-400 font-bold mb-6 flex items-center gap-2">
                                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                                LIVE_ENGAGEMENT_METRICS
                            </h3>

                            <div className="space-y-6">
                                {/* ATTENTION SPAN GRAPH (Fake) */}
                                <div>
                                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                                        <span>User Willpower</span>
                                        <span>CRITICAL</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-red-500 transition-all duration-1000"
                                            style={{ width: `${Math.max(5, 100 - (stats.time * 5))}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-950 p-4 rounded border border-slate-800">
                                        <div className="text-[10px] text-slate-500">SCROLL VELOCITY</div>
                                        <div className="text-xl text-white">{stats.time > 0 ? (stats.pixels / stats.time).toFixed(0) : 0} px/s</div>
                                    </div>
                                    <div className="bg-slate-950 p-4 rounded border border-slate-800">
                                        <div className="text-[10px] text-slate-500">CONTENT LOADED</div>
                                        <div className="text-xl text-white">{stats.dopamine * 5} Posts</div>
                                    </div>
                                </div>

                                <div className="flex-1 bg-slate-950 rounded-xl p-4 border border-slate-800 overflow-y-auto h-48 space-y-2">
                                    {log.map((l, i) => (
                                        <div key={i} className="text-xs text-orange-300/80 border-l-2 border-orange-500/50 pl-2 animate-fade-in">
                                            {l}
                                        </div>
                                    ))}
                                    {status === 'TESTING' && <div className="text-xs text-slate-600 animate-pulse">Monitoring user input...</div>}
                                </div>
                            </div>

                            <div className="mt-auto p-4 bg-orange-900/10 border border-orange-500/20 rounded-lg">
                                <h4 className="text-orange-400 font-bold text-sm mb-1">Theory: Random Rewards</h4>
                                <p className="text-xs text-slate-400">
                                    Like a slot machine, the user doesn't know if the next post will be good. <br />
                                    So they <strong className="text-white">keep pulling the lever</strong>.
                                </p>
                            </div>
                        </div>

                    </div>
                    {/* Escape Hatch */}
                    {status !== 'UNLOCKED' && (
                        <button
                            onClick={() => setStatus('UNLOCKED')}
                            className="absolute top-8 right-8 text-slate-500 hover:text-white"
                        >
                            Skip Test
                        </button>
                    )}
                </div>
            )}

            <div className="flex flex-col md:flex-row h-full max-w-6xl mx-auto items-center justify-center p-8 gap-12 opacity-20 pointer-events-none filter blur-sm">

                {/* LEFT: Briefing */}
                <div className="flex-1 space-y-6 animate-fade-in-right">
                    <div className="bg-orange-900/30 text-orange-300 w-fit px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 border border-orange-500/30">
                        <Zap size={16} /> STEP 2: HOOK
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white">
                        The Bottomless Bowl.
                    </h1>
                    <p className="text-xl text-slate-400 leading-relaxed">
                        If a user finishes reading, they might close the app.
                        <br />
                        <strong className="text-orange-400">Never let them finish.</strong>
                    </p>
                    <ul className="space-y-4 text-slate-300">
                        <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                            <MousePointer className="text-orange-400 shrink-0" />
                            <span>"Infinite Scroll" = <span className="text-white font-bold">No Stopping Cues</span></span>
                        </li>
                        <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                            <Bell className="text-orange-400 shrink-0" />
                            <span>"Red Dots" = <span className="text-white font-bold">Anxiety Trigger</span></span>
                        </li>
                    </ul>
                </div>

                {/* RIGHT: The Toolkit Card */}
                <div className="flex-1 flex flex-col items-center">
                    <div
                        className={`
                            relative w-72 h-96 rounded-3xl bg-slate-800 border-4 border-slate-700 shadow-2xl transition-all duration-500 group
                            ${status === 'UNLOCKED' ? 'ring-4 ring-orange-500 ring-offset-4 ring-offset-slate-900 bg-orange-900/20' : ''}
                        `}
                    >
                        {/* Card Content */}
                        <div className="absolute top-4 right-4 text-xs font-bold bg-slate-900 text-slate-500 px-2 py-1 rounded uppercase">
                            Module #02
                        </div>
                        <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 transition-colors ${status === 'UNLOCKED' ? 'bg-orange-500 text-white animate-spin-slow' : 'bg-slate-700 text-slate-500'}`}>
                                ♾️
                            </div>
                            <h3 className="text-2xl font-black text-white">Infinite Scroll</h3>
                            <p className="text-sm text-slate-400 px-4">
                                Automatically load new content forever. Removes the "choice" to stop.
                            </p>



                            {status === 'UNLOCKED' && (
                                <div className="mt-4 flex flex-col items-center gap-2">
                                    <div className="text-green-400 font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Unlocked
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 w-full mt-2 text-[10px] font-mono uppercase bg-slate-900 p-2 rounded-lg">
                                        <div className="text-green-400">Rev: High</div>
                                        <div className="text-orange-400">Ret: EXTREME</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>


                </div>
            </div>
        </InstaTrapLayout>
    );
};
