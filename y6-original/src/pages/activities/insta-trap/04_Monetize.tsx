
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, ArrowRight, DollarSign, Megaphone, CheckCircle2, Play } from 'lucide-react';
import { InstaTrapLayout } from './layout';

import { AdExperience } from './components/Simulations';

export const ModuleMonetize = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'INTRO' | 'TESTING' | 'PROFILE_REVIEW' | 'UNLOCKED'>('INTRO');
    const [stats, setStats] = useState({ revenue: 0, usersTargeted: 0, conversionRate: 0.0 });
    const [log, setLog] = useState<string[]>([]);

    const handleUpdate = (event: any) => {
        if (event.event === "start_campaign") {
            setLog(prev => [`[${new Date().toLocaleTimeString()}] CAMPAIGN STARTED: Target=${event.target}`, ...prev]);
        }
        if (event.event === "revenue") {
            setStats(s => ({
                ...s,
                revenue: s.revenue + event.amount,
                usersTargeted: s.usersTargeted + Math.floor(Math.random() * 100),
                conversionRate: Math.min(5.0, s.conversionRate + 0.1)
            }));
            if (Math.random() > 0.7) {
                setLog(prev => [`[${new Date().toLocaleTimeString()}] CONVERSION: +$${event.amount}.00`, ...prev.slice(0, 4)]);
            }
        }
    };

    return (
        <InstaTrapLayout title="Department: Sales" subtitle="Show me the money." currentStation={10} color="bg-slate-900">
            {(status === 'INTRO' || status === 'TESTING' || status === 'PROFILE_REVIEW' || status === 'UNLOCKED') && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="flex w-full max-w-6xl h-[700px] bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">

                        {/* LEFT: SIMULATOR OR REPORT */}
                        <div className="w-1/2 border-r border-slate-800 bg-slate-950 flex flex-col relative transition-all">
                            {status === 'TESTING' ? (
                                <>
                                    <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ad Manager Pro</span>
                                        <div className="flex gap-2 text-[10px] font-mono text-slate-400">
                                            <span>Bidding: Active</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-hidden relative">
                                        <AdExperience
                                            onUpdate={handleUpdate}
                                            onComplete={() => setStatus('PROFILE_REVIEW')}
                                        />
                                    </div>
                                </>
                            ) : status === 'INTRO' ? (
                                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900">
                                    <div className="w-32 h-32 rounded-full bg-green-500/10 border-2 border-green-500/50 flex items-center justify-center text-6xl mb-4 shadow-[0_0_40px_rgba(34,197,94,0.3)] animate-pulse">
                                        💸
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prototype #03</div>
                                        <h2 className="text-4xl font-black text-white">Targeted Ads</h2>
                                        <p className="text-lg text-slate-300">
                                            We sell the user's attention to the <br />
                                            <span className="text-green-400">highest bidder.</span>
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setStatus('TESTING')}
                                        className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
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
                                            <span className="text-green-400 font-bold">Targeted Ads</span> have been added to your toolkit.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate('/activity/pipeline?step=3')}
                                        className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                                    >
                                        CONTINUE <ArrowRight size={20} />
                                    </button>
                                </div>
                            ) : (
                                <div className="p-8 flex flex-col items-center justify-center h-full space-y-8 bg-gradient-to-br from-slate-900 to-slate-800 animate-fade-in text-center">
                                    <div className="space-y-2">
                                        <div className="w-24 h-24 bg-green-500 rounded-full mx-auto flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(34,197,94,0.5)] animate-pulse">
                                            💸
                                        </div>
                                        <h2 className="text-3xl font-black text-white">Campaign Results</h2>
                                        <p className="text-slate-400">High yield. Zero ethics.</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 col-span-2">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Total Revenue</div>
                                            <div className="text-4xl font-mono font-black text-green-400">${stats.revenue.toFixed(2)}</div>
                                        </div>
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Users Exploited</div>
                                            <div className="text-xl font-mono font-black text-white">{stats.usersTargeted.toLocaleString()}</div>
                                        </div>
                                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                            <div className="text-slate-500 text-xs font-bold uppercase">Conv. Rate</div>
                                            <div className="text-xl font-mono font-black text-purple-400">{stats.conversionRate.toFixed(1)}%</div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setStatus('UNLOCKED')}
                                        className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-full font-bold shadow-lg animate-bounce"
                                    >
                                        Add to Toolkit
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* RIGHT: LIVE METRICS */}
                        <div className="w-1/2 bg-slate-900 p-8 flex flex-col font-mono border-l border-slate-800">
                            <h3 className="text-green-400 font-bold mb-6 flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                REAL_TIME_REVENUE
                            </h3>

                            <div className="space-y-6">
                                {/* REVENUE GRAPH (Fake) */}
                                <div>
                                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                                        <span>Projected Growth</span>
                                        <span>EXPONENTIAL</span>
                                    </div>
                                    <div className="flex items-end gap-1 h-16 opacity-50">
                                        {[...Array(20)].map((_, i) => (
                                            <div key={i}
                                                className="flex-1 bg-green-500 transition-all duration-300"
                                                style={{ height: `${Math.random() * 100}%`, opacity: i / 20 }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-slate-950 p-4 rounded border border-slate-800">
                                        <div className="text-[10px] text-slate-500">CURRENT CPM</div>
                                        <div className="text-xl text-white">$12.50</div>
                                    </div>
                                    <div className="bg-slate-950 p-4 rounded border border-slate-800">
                                        <div className="text-[10px] text-slate-500">BOUNCE RATE</div>
                                        <div className="text-xl text-red-400">Low</div>
                                    </div>
                                </div>

                                <div className="flex-1 bg-slate-950 rounded-xl p-4 border border-slate-800 overflow-y-auto h-48 space-y-2">
                                    {log.length === 0 && <div className="text-xs text-slate-600 animate-pulse">Waiting for campaign launch...</div>}
                                    {log.map((l, i) => (
                                        <div key={i} className="text-xs text-green-300/80 border-l-2 border-green-500/50 pl-2 animate-fade-in">
                                            {l}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto p-4 bg-green-900/10 border border-green-500/20 rounded-lg">
                                <h4 className="text-green-400 font-bold text-sm mb-1">Business Logic</h4>
                                <p className="text-xs text-slate-400">
                                    Users pay with their <strong className="text-white">time</strong>. Advertisers pay us with <strong className="text-white">money</strong>.
                                    We sell the users to the advertisers.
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
                    <div className="bg-green-900/30 text-green-300 w-fit px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 border border-green-500/30">
                        <TrendingUp size={16} /> STEP 3: MONETIZE
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white">
                        The Price of Attention.
                    </h1>
                    <p className="text-xl text-slate-400 leading-relaxed">
                        We have their data. We have their attention.
                        <br />
                        Now we sell it to the highest bidder.
                    </p>
                    <ul className="space-y-4 text-slate-300">
                        <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                            <DollarSign className="text-green-400 shrink-0" />
                            <span>"Targeted Ads" = <span className="text-white font-bold">Using that Quiz data</span></span>
                        </li>
                        <li className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg border border-slate-700">
                            <Megaphone className="text-green-400 shrink-0" />
                            <span>"Sponsored Post" = <span className="text-white font-bold">Fake Content</span></span>
                        </li>
                    </ul>
                </div>

                {/* RIGHT: The Toolkit Card */}
                <div className="flex-1 flex flex-col items-center">
                    <div
                        className={`
                            relative w-72 h-96 rounded-3xl bg-slate-800 border-4 border-slate-700 shadow-2xl transition-all duration-500 group
                            ${status === 'UNLOCKED' ? 'ring-4 ring-green-500 ring-offset-4 ring-offset-slate-900 bg-green-900/20' : ''}
                        `}
                    >
                        {/* Card Content */}
                        <div className="absolute top-4 right-4 text-xs font-bold bg-slate-900 text-slate-500 px-2 py-1 rounded uppercase">
                            Module #03
                        </div>
                        <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 transition-colors ${status === 'UNLOCKED' ? 'bg-green-500 text-white animate-spin-slow' : 'bg-slate-700 text-slate-500'}`}>
                                💰
                            </div>
                            <h3 className="text-2xl font-black text-white">Targeted Ads</h3>
                            <p className="text-sm text-slate-400 px-4">
                                Insert ads into the infinite feed. <br />
                                <span className="text-red-400">Warning: Users hate this.</span>
                            </p>



                            {status === 'UNLOCKED' && (
                                <div className="mt-4 flex flex-col items-center gap-2">
                                    <div className="text-green-400 font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Unlocked
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 w-full mt-2 text-[10px] font-mono uppercase bg-slate-900 p-2 rounded-lg">
                                        <div className="text-green-400">Rev: EXTREME</div>
                                        <div className="text-red-400">Ret: BAD</div>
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
