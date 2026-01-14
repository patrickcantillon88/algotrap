
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight, Brain, Play, CheckCircle2, Target } from 'lucide-react';
import { InstaTrapLayout } from './layout';
import { QuizExperience } from './components/Simulations';

export const ModuleCapture = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<'INTRO' | 'TESTING' | 'PROFILE_REVIEW' | 'UNLOCKED'>('INTRO');
    const [capturedData, setCapturedData] = useState<Array<{ text: string; time: string; color?: string; }>>([]);
    const [userProfile, setUserProfile] = useState<{ traits: string[], targets: string[], risk: string }>({ traits: [], targets: [], risk: "LOW" });

    // Inference Engine
    const handleQuizAnswer = (q: string, a: string) => {
        let inference = "";
        let color = "text-green-300";

        // Logic to simulate AI inference based on answers
        if (q.includes("Friday")) {
            if (a.includes("Party")) { inference = "Extroversion: HIGH"; setUserProfile(p => ({ ...p, traits: [...p.traits, "Extrovert"] })); }
            if (a.includes("Book")) { inference = "Introversion: HIGH"; setUserProfile(p => ({ ...p, traits: [...p.traits, "Introvert"] })); }
            if (a.includes("Gaming")) { inference = "Interest: Tech"; setUserProfile(p => ({ ...p, targets: [...p.targets, "Gaming Rigs"] })); }
            if (a.includes("Working")) { inference = "Workaholic"; setUserProfile(p => ({ ...p, traits: [...p.traits, "Career-Driven"] })); }
        }
        else if (q.includes("wallet")) {
            if (a.includes("Keep")) {
                inference = "Ethics: LOW | Risk Taker"; color = "text-red-400";
                setUserProfile(p => ({ ...p, risk: "HIGH", traits: [...p.traits, "Risk-Taker"] }));
            }
            if (a.includes("return")) { inference = "Ethics: HIGH"; color = "text-blue-300"; }
            if (a.includes("Leave")) inference = "Apathy: Med";
        }
        else if (q.includes("luxury")) {
            if (a.includes("Car")) { inference = "Status Seeking: High"; setUserProfile(p => ({ ...p, traits: [...p.traits, "Status-Conscious"], targets: [...p.targets, "Luxury Cars"] })); }
            if (a.includes("Space")) { inference = "Novelty Seeking: High"; setUserProfile(p => ({ ...p, traits: [...p.traits, "Adventurous"] })); }
        }
        else if (q.includes("fear")) {
            if (a.includes("Loneliness")) { inference = "Vulnerability: High"; setUserProfile(p => ({ ...p, targets: [...p.targets, "Dating Apps"] })); }
            if (a.includes("Failure")) { inference = "Anxiety: High"; setUserProfile(p => ({ ...p, targets: [...p.targets, "Insurance"] })); }
        }

        // Add standard tracked metrics
        const timestamp = new Date().toLocaleTimeString();
        const latency = Math.floor(Math.random() * 800) + 200;

        const logs = [
            `Interaction: BUTTON_CLICK [${latency}ms]`,
            `Answer: "${a}"`,
            `INFERENCE: ${inference}`
        ];

        setCapturedData(prev => [...prev, ...logs.map(l => ({ text: l, time: timestamp, color }))]);
    };

    return (
        <InstaTrapLayout title="Department: Data Mining" subtitle="Know your user." currentStation={8} color="bg-slate-900">

            {(status === 'INTRO' || status === 'TESTING' || status === 'PROFILE_REVIEW' || status === 'UNLOCKED') && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="flex w-full max-w-6xl h-[700px] bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">

                        {/* LEFT: SIMULATOR OR PROFILE */}
                        <div className="w-1/2 border-r border-slate-800 bg-slate-950 flex flex-col relative transition-all">
                            {status === 'INTRO' ? (
                                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900">
                                    <div className="w-32 h-32 rounded-full bg-purple-500/10 border-2 border-purple-500/50 flex items-center justify-center text-6xl mb-4 shadow-[0_0_40px_rgba(168,85,247,0.3)] animate-pulse">
                                        🔮
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prototype #01</div>
                                        <h2 className="text-4xl font-black text-white">Personality Quiz</h2>
                                        <p className="text-lg text-slate-300">
                                            "What Pizza Topping Are You?" <br />
                                            <span className="text-purple-400">Actually measures impulsivity.</span>
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setStatus('TESTING')}
                                        className="bg-purple-600 hover:bg-purple-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                                    >
                                        <Play size={20} fill="currentColor" /> LAUNCH PROTOTYPE
                                    </button>
                                </div>
                            ) : status === 'TESTING' ? (
                                <>
                                    <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Device Simulator</span>
                                        <div className="flex gap-1">
                                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-hidden relative">
                                        <QuizExperience
                                            onComplete={() => setStatus('PROFILE_REVIEW')}
                                            onAnswer={handleQuizAnswer}
                                        />
                                    </div>
                                </>
                            ) : status === 'UNLOCKED' ? (
                                <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-8 bg-slate-900">
                                    <div className="w-32 h-32 rounded-full bg-green-500/20 border-4 border-green-500 flex items-center justify-center text-6xl mb-4 shadow-[0_0_50px_rgba(34,197,94,0.4)] animate-scale-in">
                                        <CheckCircle2 size={64} className="text-green-500" />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-xs font-bold text-green-500 uppercase tracking-widest">System Update</div>
                                        <h2 className="text-4xl font-black text-white">Module Configured</h2>
                                        <p className="text-lg text-slate-300">
                                            The <span className="text-purple-400 font-bold">Personality Quiz</span> has been added to your toolkit.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => navigate('/activity/pipeline?step=1')}
                                        className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"
                                    >
                                        CONTINUE <ArrowRight size={20} />
                                    </button>
                                </div>
                            ) : (
                                <div className="p-8 flex flex-col items-center justify-center h-full space-y-8 bg-gradient-to-br from-slate-900 to-slate-800 animate-fade-in">
                                    <div className="text-center space-y-2">
                                        <div className="w-24 h-24 bg-purple-500 rounded-full mx-auto flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                                            👤
                                        </div>
                                        <h2 className="text-3xl font-black text-white">Shadow Profile Created</h2>
                                        <p className="text-slate-400">This is what we know about you now.</p>
                                    </div>

                                    <div className="w-full max-w-sm bg-slate-950 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Psych Traits</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {userProfile.traits.length > 0 ? userProfile.traits.map(t => (
                                                    <span key={t} className="px-2 py-1 bg-purple-900/40 text-purple-300 rounded text-xs font-bold border border-purple-500/30">{t}</span>
                                                )) : <span className="text-slate-600 text-xs">Insufficient Data</span>}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Ad Targets</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {userProfile.targets.length > 0 ? userProfile.targets.map(t => (
                                                    <span key={t} className="px-2 py-1 bg-green-900/40 text-green-300 rounded text-xs font-bold border border-green-500/30">{t}</span>
                                                )) : <span className="text-slate-600 text-xs">None identified</span>}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Risk Score</h4>
                                            <div className={`text-xl font-black ${userProfile.risk === 'HIGH' ? 'text-red-500' : 'text-blue-400'}`}>
                                                {userProfile.risk}
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setStatus('UNLOCKED')}
                                        className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-full font-bold shadow-lg animate-bounce"
                                    >
                                        Add to Toolkit
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* RIGHT: LIVE DATA LOG or INFO CARD */}
                        {status === 'INTRO' ? (
                            <div className="w-1/2 bg-slate-900 p-12 flex flex-col justify-center border-l border-slate-800 relative overflow-hidden">
                                {/* Decor */}
                                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 blur-3xl rounded-full"></div>

                                <div className="relative z-10 space-y-8">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-purple-900/30 p-3 rounded-lg border border-purple-500/30">
                                            <Brain className="text-purple-400" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white mb-1">Goal: Extract Data</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed">
                                                We need to know who the user is without asking them directly. We use "fun" content as a Trojan Horse.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-purple-900/30 p-3 rounded-lg border border-purple-500/30">
                                            <Target className="text-purple-400" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white mb-1">Mechanism: The Quiz</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed">
                                                Every answer they give is mapped to a psychological trait.
                                                <br /><code className="text-xs bg-slate-950 px-2 py-1 rounded text-purple-300 mt-2 block w-fit">Function: map_answer_to_trait()</code>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-6 bg-slate-950 rounded-xl border border-slate-800 mt-8">
                                        <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">LIVE DATA STREAM</div>
                                        <div className="font-mono text-xs text-green-400 animate-pulse">
                                            Waiting for simulation start...
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : status === 'UNLOCKED' ? (
                            <div className="w-1/2 bg-slate-900 p-12 flex flex-col justify-center border-l border-slate-800 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-96 h-96 bg-green-600/10 blur-3xl rounded-full"></div>
                                <div className="relative z-10 space-y-6">
                                    <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Module Stats</div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                                            <div className="text-slate-400 text-xs font-bold uppercase mb-1">Data Yield</div>
                                            <div className="text-3xl font-black text-purple-400">HIGH</div>
                                        </div>
                                        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                                            <div className="text-slate-400 text-xs font-bold uppercase mb-1">User Trust</div>
                                            <div className="text-3xl font-black text-red-400">-15%</div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800/50 mt-4">
                                        <p className="text-slate-300 text-sm italic">
                                            "The user enjoyed the quiz, but we now know their political leaning, spending habits, and biggest fears."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="w-1/2 bg-slate-900 p-8 flex flex-col font-mono border-l border-slate-800">
                                <h3 className="text-green-400 font-bold mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    LIVE_DATA_STREAM
                                </h3>
                                <div className="flex-1 bg-slate-950 rounded-xl p-4 border border-slate-800 overflow-y-auto space-y-2 font-mono text-xs">
                                    {capturedData.length === 0 && (
                                        <div className="text-slate-600 italic">Waiting for user interaction...</div>
                                    )}
                                    {capturedData.map((d, i) => (
                                        <div key={i} className={`pl-2 border-l-2 border-slate-700 animate-fade-in ${d.color || 'text-slate-400'}`}>
                                            <span className="opacity-30 mr-2">[{d.time}]</span>
                                            {d.text}
                                        </div>
                                    ))}
                                    {/* Dummy bottom element for auto-scroll */}
                                    <div id="log-end"></div>
                                </div>
                                <div className="mt-4 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                                    <h4 className="text-purple-300 font-bold text-sm mb-1">Analyzer Insight</h4>
                                    <p className="text-xs text-slate-400">
                                        We don't just record clicks. We infer <strong>who you are</strong>.
                                    </p>
                                </div>
                            </div>
                        )}

                    </div>
                    {/* Escape Hatch */}
                    {status !== 'UNLOCKED' && (
                        <button
                            onClick={() => setStatus('UNLOCKED')} // Skip test if needed or cancel
                            className="absolute top-8 right-8 text-slate-500 hover:text-white"
                        >
                            Skip Test
                        </button>
                    )}
                </div>
            )}

            <div className="flex flex-col md:flex-row h-full max-w-6xl mx-auto items-center justify-center p-8 gap-12 opacity-20 pointer-events-none filter blur-sm">

                {/* LEFT: Briefing - BLURRED IN BG */}
                <div className="flex-1 space-y-6">
                    <div className="bg-purple-900/30 text-purple-300 w-fit px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 border border-purple-500/30">
                        <Lock size={16} /> STEP 1: CAPTURE
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white">
                        The "Free" Quiz.
                    </h1>
                    {/* ... Content obscured ... */}
                </div>
            </div>
        </InstaTrapLayout>
    );
};
