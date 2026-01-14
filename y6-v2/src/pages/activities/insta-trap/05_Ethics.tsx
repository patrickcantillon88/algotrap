
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, Clock, AlertTriangle, CheckCircle2, Play } from 'lucide-react';
import { InstaTrapLayout } from './layout';
import { TimeLimitExperience } from './components/Simulations';

export const ModuleEthics = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'INTRO' | 'TESTING' | 'REPORT' | 'UNLOCKED'>('INTRO');
    const [stats, setStats] = useState({ ethics: 50, revenue: 0, decisions: 0 });

    const handleUpdate = (event: any) => {
        if (event.event === "decision") {
            setStats(s => ({
                ...s,
                decisions: s.decisions + 1,
                ethics: event.type === 'enforce' ? Math.min(100, s.ethics + 10) : Math.max(0, s.ethics - 10),
                revenue: event.type === 'ignore' ? s.revenue + 50 : s.revenue
            }));
        }
    };

    return (
        <InstaTrapLayout title="Department: Legal & Safety" subtitle="Don't get sued." currentStation={11} color="bg-slate-900">

            {(status === 'INTRO' || status === 'TESTING' || status === 'REPORT' || status === 'UNLOCKED') && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="flex w-full max-w-6xl h-[700px] bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">

                        {/* LEFT: SIMULATOR OR REPORT */}
                        <div className="w-1/2 border-r border-slate-800 bg-slate-950 flex flex-col relative transition-all">
                            {status === 'TESTING' ? (
                                <>
                                    <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Usage Time Simulator v0.9</span>
                                        <div className="flex gap-2 text-[10px] font-mono text-slate-400">
                                            <span>Session: Active</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-hidden relative">
                                        <TimeLimitExperience
                                            onUpdate={handleUpdate}
                                            onComplete={() => setStatus('REPORT')}
                                        />
                                    </div>
                                </>
                            ) : status === 'INTRO' ? (
                                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900">
                                    <div className="w-32 h-32 rounded-full bg-blue-500/10 border-2 border-blue-500/50 flex items-center justify-center text-6xl mb-4 shadow-[0_0_40px_rgba(59,130,246,0.3)] animate-pulse">
                                        ⏱️
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prototype #04</div>
                                        <h2 className="text-4xl font-black text-white">Time Limits</h2>
                                        <p className="text-lg text-slate-300">
                                            Tell the user to take a break. <br />
                                            <span className="text-blue-400">Great for ethics. Bad for business.</span>
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setStatus('TESTING')}
                                        className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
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
                                            <span className="text-blue-400 font-bold">Time Limit</span> has been added to your toolkit.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate('/activity/pipeline?step=4')}
                                        className="bg-white text-indigo-900 px-10 py-4 rounded-xl font-black text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                                    >
                                        ENTER THE STUDIO <ArrowRight size={20} />
                                    </button>
                                </div>
                            ) : (
                                <div className="p-8 flex flex-col items-center justify-center h-full space-y-8 bg-gradient-to-br from-slate-900 to-slate-800 animate-fade-in text-center">
                                    <div className="space-y-2">
                                        <div className="w-24 h-24 bg-blue-500 rounded-full mx-auto flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse">
                                            ⚖️
                                        </div>
                                        <h2 className="text-3xl font-black text-white">Impact Report</h2>
                                        <p className="text-slate-400">Balance Sheet Updated.</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Revenue Gained</div>
                                            <div className="text-2xl font-mono font-black text-green-400">+${stats.revenue}</div>
                                            <div className="text-[10px] text-slate-600">From Ignoring Limits</div>
                                        </div>
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Ethical Score</div>
                                            <div className={`text-2xl font-mono font-black ${stats.ethics > 50 ? 'text-blue-400' : 'text-red-400'}`}>
                                                {stats.ethics}/100
                                            </div>
                                            <div className="text-[10px] text-slate-600">Company Reputation</div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setStatus('UNLOCKED')}
                                        className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold shadow-lg animate-bounce"
                                    >
                                        Add to Toolkit
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* RIGHT: LIVE METRICS */}
                        <div className="w-1/2 bg-slate-900 p-8 flex flex-col font-mono border-l border-slate-800">
                            <h3 className="text-blue-400 font-bold mb-6 flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                                SAFETY_MONITOR
                            </h3>

                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                                        <span>User Addiction Level</span>
                                        <span>CRITICAL</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-red-500 transition-all duration-1000 w-[85%]"></div>
                                    </div>
                                </div>

                                <div className="p-4 bg-slate-950 rounded border border-slate-800 space-y-2">
                                    <div className="text-xs text-slate-500 uppercase">Decision Log</div>
                                    {stats.decisions === 0 && <div className="text-slate-600 italic text-sm">Waiting for triggers...</div>}
                                    {Array.from({ length: stats.decisions }).map((_, i) => (
                                        <div key={i} className="text-xs text-green-400 border-l border-green-500 pl-2">
                                            User Warning Triggered
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg">
                                <h4 className="text-blue-400 font-bold text-sm mb-1">Theory: The "Good Guy" Badge</h4>
                                <p className="text-xs text-slate-400">
                                    Add a feature that hurts revenue slightly (Time Limits) to gain massive <strong className="text-white">PR Immunity</strong>.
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
                    <div className="bg-blue-900/30 text-blue-300 w-fit px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 border border-blue-500/30">
                        <Shield size={16} /> STEP 4: PROTECT
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white">
                        The Conscious Choice.
                    </h1>
                    <p className="text-xl text-slate-400 leading-relaxed">
                        If our app is TOO addictive, we might get banned.
                        <br />
                        Sometimes we add features that <strong className="text-blue-400">help</strong> the user (and make us look good).
                    </p>
                    <ul className="space-y-4 text-slate-300">
                        <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                            <Clock className="text-blue-400 shrink-0" />
                            <span>"Time Limit Warning" = <span className="text-white font-bold">Stops Addiction</span></span>
                        </li>
                        <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                            <AlertTriangle className="text-blue-400 shrink-0" />
                            <span>"Fake News Label" = <span className="text-white font-bold">Truth</span></span>
                        </li>
                    </ul>
                </div>

                {/* RIGHT: The Toolkit Card */}
                <div className="flex-1 flex flex-col items-center">
                    <div
                        className={`
                            relative w-72 h-96 rounded-3xl bg-slate-800 border-4 border-slate-700 shadow-2xl transition-all duration-500 group
                            ${status === 'UNLOCKED' ? 'ring-4 ring-blue-500 ring-offset-4 ring-offset-slate-900 bg-blue-900/20' : ''}
                        `}
                    >
                        {/* Card Content */}
                        <div className="absolute top-4 right-4 text-xs font-bold bg-slate-900 text-slate-500 px-2 py-1 rounded uppercase">
                            Module #04
                        </div>
                        <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 transition-colors ${status === 'UNLOCKED' ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-500'}`}>
                                ⚖️
                            </div>
                            <h3 className="text-2xl font-black text-white">Time Limit</h3>
                            <p className="text-sm text-slate-400 px-4">
                                Tell the user to take a break. <br />
                                <span className="text-blue-400">Great for ethics. Bad for business.</span>
                            </p>



                            {status === 'UNLOCKED' && (
                                <div className="grid grid-cols-2 gap-2 w-full mt-4 text-[10px] font-mono uppercase bg-slate-900 p-2 rounded-lg">
                                    <div className="text-red-400">Rev: LOW</div>
                                    <div className="text-slate-400">Data: Low</div>
                                    <div className="text-red-400">Ret: BAD</div>
                                    <div className="text-green-400">Eth: HERO</div>
                                </div>
                            )}
                        </div>
                    </div>


                </div>
            </div>
        </InstaTrapLayout>
    );
};
