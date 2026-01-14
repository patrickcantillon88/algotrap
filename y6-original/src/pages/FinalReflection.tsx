import React, { useRef } from 'react';
import { InstaTrapLayout } from './activities/insta-trap/layout';
import { Brain, Shield, Gamepad2, CheckCircle2, ArrowRight, Download } from 'lucide-react';

import html2canvas from 'html2canvas';

const FinalReflection: React.FC = () => {
    // Session data would be used here for dynamic results if needed
    // const { sessionData } = useSession(); 

    const cardRef = useRef<HTMLDivElement>(null);
    const [isGenerating, setIsGenerating] = React.useState(false);

    const handleDownload = async () => {
        if (!cardRef.current || isGenerating) return;

        setIsGenerating(true);

        try {
            // Wait a brief moment to ensure styles are stable
            await new Promise(resolve => setTimeout(resolve, 100));

            const canvas = await html2canvas(cardRef.current, {
                backgroundColor: '#0f172a', // slate-900 match
                scale: 2, // High resolution
                useCORS: true, // Handle cross-origin images if any
                logging: false
            });

            const image = canvas.toDataURL("image/png");
            const link = document.createElement('a');
            link.href = image;
            link.download = `InstaTrap_Identity_Audit_${Date.now()}.png`;
            link.click();
        } catch (err) {
            console.error("Failed to generate card:", err);
            alert("Could not generate image. Please try taking a screenshot manually.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <InstaTrapLayout title="Mission Complete" subtitle="System Audit" currentStation={4} color="bg-slate-950">
            <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-950 overflow-y-auto">
                <div className="max-w-5xl w-full space-y-12 animate-fade-in-up pb-20">

                    {/* Header */}
                    <div className="text-center space-y-6 pt-10">
                        <div className="w-24 h-24 bg-indigo-600 rounded-2xl rotate-3 flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/40 border-4 border-indigo-400/20">
                            <CheckCircle2 size={48} className="text-white transform -rotate-3" />
                        </div>
                        <div className="space-y-2">
                            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">THE LOOP IS CLOSED</h1>
                            <p className="text-2xl text-slate-400 max-w-2xl mx-auto font-light">
                                You built the algorithm. You deployed the trap. <br /><span className="text-indigo-400 font-bold">You became the user.</span>
                            </p>
                        </div>
                    </div>

                    {/* === CAPTURE CARD AREA === */}
                    <div ref={cardRef} className="bg-slate-900 border border-indigo-500/20 p-8 md:p-12 rounded-[2rem] relative overflow-hidden shadow-2xl">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-stretch">

                            {/* Left Column: The Analysis */}
                            <div className="flex-1 space-y-8">
                                <div className="space-y-2 border-b border-indigo-500/20 pb-6">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">WHO OWNS YOUR<br />IDENTITY?</h2>
                                        <div className="bg-indigo-950/50 border border-indigo-500/30 px-3 py-1 rounded text-[10px] font-mono text-indigo-400 uppercase tracking-widest">
                                            sys.audit_final
                                        </div>
                                    </div>
                                    <p className="text-indigo-400 font-bold uppercase tracking-widest text-sm">Total Surveillance Analysis</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-6 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-colors group">
                                        <div className="bg-indigo-900/30 p-4 rounded-xl group-hover:bg-indigo-600 transition-colors"><Shield className="text-indigo-400 group-hover:text-white" size={24} /></div>
                                        <div>
                                            <div className="text-white font-black text-lg">THE PROFILER</div>
                                            <div className="text-slate-400 text-sm">Labels <span className="text-white font-bold">WHO</span> you are.</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-colors group">
                                        <div className="bg-cyan-900/30 p-4 rounded-xl group-hover:bg-cyan-600 transition-colors"><Brain className="text-cyan-400 group-hover:text-white" size={24} /></div>
                                        <div>
                                            <div className="text-white font-black text-lg">THE SPY</div>
                                            <div className="text-slate-400 text-sm">Watches <span className="text-white font-bold">WHAT</span> you do.</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 hover:border-green-500/50 transition-colors group">
                                        <div className="bg-green-900/30 p-4 rounded-xl group-hover:bg-green-600 transition-colors"><Gamepad2 className="text-green-400 group-hover:text-white" size={24} /></div>
                                        <div>
                                            <div className="text-white font-black text-lg">THE TROJAN</div>
                                            <div className="text-slate-400 text-sm">Steals <span className="text-white font-bold">EVERYTHING</span> else.</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: The Value */}
                            <div className="w-full md:w-80 flex flex-col">
                                <div className="flex-1 bg-gradient-to-b from-indigo-900/80 to-slate-900 p-8 rounded-3xl border border-indigo-500/30 flex flex-col items-center justify-center text-center space-y-4 shadow-xl relative overflow-hidden group">
                                    {/* Using inline SVG data URI instead of external URL to prevent CORS issues */}
                                    <div className="absolute inset-0 opacity-20" style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                                    }}></div>

                                    <div className="relative z-10 space-y-2">
                                        <div className="text-indigo-300 font-bold uppercase text-xs tracking-widest bg-indigo-950/50 px-3 py-1 rounded-full mx-auto w-fit">Your Data Value</div>
                                        <div className="text-6xl font-black text-white tracking-tighter shadow-glow">~£30.00</div>
                                        <div className="text-indigo-200/60 text-xs font-mono">PER SESSION REVENUE</div>
                                    </div>

                                    <div className="w-full h-px bg-indigo-500/30 pt-8 mt-8"></div>
                                    <div className="text-[10px] text-slate-400 text-center leading-relaxed px-4">
                                        *Estimated based on average ad revenue, data brokerage fees, and engagement metrics captured during this session.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
                        <button
                            onClick={handleDownload}
                            disabled={isGenerating}
                            className={`w-full md:w-auto px-8 py-4 font-bold rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 ${isGenerating
                                    ? 'bg-indigo-800 text-indigo-300 cursor-wait'
                                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/20'
                                }`}
                        >
                            {isGenerating ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-indigo-300 border-t-transparent rounded-full animate-spin"></div>
                                    GENERATING IMAGE...
                                </>
                            ) : (
                                <>
                                    <Download size={20} /> DOWNLOAD RESULT CARD
                                </>
                            )}
                        </button>
                        <button
                            onClick={() => window.location.href = '/'}
                            className="w-full md:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl flex items-center justify-center gap-3 transition-all border border-slate-700"
                        >
                            <ArrowRight size={20} /> EXIT SIMULATION
                        </button>
                    </div>

                    {/* Final Lesson & Checklist */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-800/50">
                        <div className="space-y-6">
                            <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                "When the app is free,<br />YOU are the product."
                            </h3>
                            <p className="text-lg text-slate-400 leading-relaxed">
                                This simulation wasn't just a game. It was a mirror. Every click, every pause, every reaction was tracked—just like in the real world.
                            </p>
                        </div>

                        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl space-y-6">
                            <h3 className="text-white font-bold uppercase flex items-center gap-3 text-sm tracking-widest">
                                <Shield className="text-green-500" size={18} /> Defense Protocol
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "Read permissions before clicking 'Allow'",
                                    "Cover your camera when not in use",
                                    "Question why a 'free' game needs your location",
                                    "Educate your friends about the trap"
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4 items-start group">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${['bg-indigo-900/50 text-indigo-400', 'bg-cyan-900/50 text-cyan-400', 'bg-purple-900/50 text-purple-400', 'bg-green-900/50 text-green-400'][i]}`}>
                                            <span className="text-xs font-bold">{i + 1}</span>
                                        </div>
                                        <span className="text-slate-300 text-sm group-hover:text-white transition-colors">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </InstaTrapLayout>
    );
};

export default FinalReflection;
