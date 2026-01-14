import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Zap, AlertTriangle, Search } from 'lucide-react';
import { StorageService } from '../../services/storageService';

const CATEGORIES = ['Space', 'Pranks', 'Gaming', 'Cooking', 'Music'];

const Activity2: React.FC = () => {
    const navigate = useNavigate();

    // Guided Step System
    const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0);
    // 0: Intro (One Footprint)
    // 1: Analysis (Liquid Fill / Prediction)
    // 2: The Report (Confidence Score)
    // 3: The Comparison (Side-by-side)
    // 4: The Question (Reflection)

    const [selectedAnswer, setSelectedAnswer] = useState<'data' | 'math' | null>(null);
    const [studentStats, setStudentStats] = useState<Record<string, number>>({});

    // Animation state for "Prediction"
    const [predictionVisible, setPredictionVisible] = useState(false);

    useEffect(() => {
        const saved = StorageService.getFootprints();
        if (saved) {
            const stats: Record<string, number> = {};
            CATEGORIES.forEach(c => stats[c] = 0);
            saved.studentFootprints.forEach(id => {
                let cat = 'Other';
                if (id === 'mars') cat = 'Space';
                if (id === 'prank') cat = 'Pranks';
                if (id === 'minecraft') cat = 'Gaming';
                if (id === 'cake') cat = 'Cooking';
                if (id === 'songs') cat = 'Music';
                if (id === 'cats') cat = 'Animals';
                if (id === 'soccer') cat = 'Sports';
                if (id === 'art') cat = 'Art';
                if (stats[cat] !== undefined) stats[cat] += 20;
            });
            setStudentStats(stats);
        } else {
            setStudentStats({ Space: 40, Gaming: 20, Pranks: 0, Cooking: 0, Music: 20 });
        }
    }, []);

    const nextStep = () => {
        if (step === 0) {
            setStep(1);
            // Sequence for Step 1
            setTimeout(() => setPredictionVisible(true), 1000); // Wait 1s, then show "Ghost" prediction
            setTimeout(() => setStep(2), 5000); // 5s total for Analysis before showing Score
        } else if (step < 4) {
            // @ts-ignore
            setStep(step + 1);
        }
    };

    return (
        <div className="h-full flex flex-col bg-slate-900 overflow-y-auto">
            <header className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center shadow-md shrink-0">
                <h1 className="text-white font-black uppercase flex items-center gap-2">
                    <BarChart className="text-blue-500" />
                    The Tally Counter
                </h1>
                {step > 0 && (
                    <div className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded font-mono text-xs font-bold border border-blue-500/30">
                        STEP {step}/4
                    </div>
                )}
            </header>

            <div className="flex-1 flex relative">

                {/* JAMIE'S SIDE */}
                <div className={`transition-all duration-700 ease-in-out p-4 flex flex-col items-center bg-slate-100 z-10
                    ${step >= 3 ? 'w-1/2 border-r border-slate-300' : 'w-full'}`}
                >
                    <h2 className="text-xl font-bold text-slate-700 mb-4 text-center">
                        JAMIE'S FOOTPRINT
                        <span className="block text-xs font-normal text-slate-500 mt-1">(The one accidental click)</span>
                    </h2>

                    {/* Step 0: The Raw Data */}
                    {step === 0 && (
                        <div className="flex flex-col items-center mt-4">
                            <div className="text-8xl text-slate-300 mb-4 filter drop-shadow-xl relative">
                                👣
                                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-ping">1</div>
                            </div>
                            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 text-center max-w-xs">
                                <p className="font-bold text-slate-800">1 "Prank" Interaction</p>
                                <p className="text-xs text-slate-500">Sunday, 4:15 PM</p>
                            </div>
                            <button onClick={nextStep} className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold shadow-xl animate-pulse flex items-center gap-2">
                                <Zap size={16} fill="currentColor" />
                                RUN ALGORITHM
                            </button>
                        </div>
                    )}

                    {/* Step 1+: The Chart with Prediction Logic */}
                    {step > 0 && (
                        <div className="w-full max-w-xs space-y-2 mt-4">
                            {/* Narrative Overlay for Step 1 */}
                            {step === 1 && (
                                <div className="absolute top-24 left-0 right-0 z-20 flex justify-center pointer-events-none">
                                    <div className={`bg-slate-900/90 text-white px-4 py-2 rounded-lg text-sm font-mono shadow-xl transition-all duration-500 flex items-center gap-2
                                        ${predictionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                                    `}>
                                        <Search size={14} className="text-blue-400 animate-spin" />
                                        <span>"User likes Pranks. Finding MORE Pranks..."</span>
                                    </div>
                                </div>
                            )}

                            {CATEGORIES.map(cat => {
                                const isPranks = cat === 'Pranks';
                                return (
                                    <div key={cat} className="w-full">
                                        <div className="flex justify-between text-xs font-bold text-slate-500 mb-1 uppercase">
                                            <span>{cat}</span>
                                            {step >= 2 && isPranks && <span className="text-red-600 font-black animate-scale-up">HIGH CONFIDENCE</span>}
                                        </div>
                                        <div className="h-8 bg-slate-200 rounded-lg overflow-hidden relative shadow-inner border border-slate-300">
                                            {/* Base Data (Real Click) */}
                                            <div
                                                className={`h-full absolute left-0 top-0 transition-all duration-1000 ease-out z-10 flex items-center pl-2
                                                    ${isPranks ? 'bg-red-500' : 'bg-slate-300'}
                                                `}
                                                style={{ width: step === 1 ? '10%' : (isPranks ? '20%' : '0%') }} // 1 click = 20%
                                            >
                                                {isPranks && <span className="text-[10px] text-white font-bold opacity-80">CLICK</span>}
                                            </div>

                                            {/* Prediction Data (Ghost Fill) */}
                                            {isPranks && (
                                                <div
                                                    className={`h-full absolute left-0 top-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmM4MTgxIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNlZjQ0NDQiLz4KPC9zdmc+')] 
                                                        transition-all duration-[2000ms] delay-1000 ease-out z-0 flex items-center justify-end pr-2
                                                    `}
                                                    style={{ width: (step === 1 && predictionVisible) || step > 1 ? '100%' : '0%' }}
                                                >
                                                    {predictionVisible && <span className="text-[9px] text-red-900 font-bold bg-white/50 px-1 rounded animate-pulse">PREDICTED INTEREST</span>}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Step 2: The Report (Confidence Score) */}
                    {step === 2 && (
                        <div className="mt-4 animate-slide-up w-full max-w-sm">
                            <div className="bg-white border-2 border-slate-200 p-6 rounded-2xl shadow-xl relative text-center">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-1 rounded-full font-mono text-xs font-bold border-2 border-slate-200">
                                    ALGORITHM REPORT
                                </div>
                                <h3 className="font-bold text-slate-500 text-sm mb-1 uppercase tracking-widest">Confidence Score</h3>
                                <div className="text-5xl font-black text-slate-900 mb-2">100%</div>

                                <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                                    "I have looked at 1 item. That item is a <strong>Prank</strong>.
                                    <br />Therefore, I am 100% sure you want more."
                                </p>

                                <div className="bg-red-50 border border-red-100 p-3 rounded-lg text-xs text-left mb-4 flex gap-3 items-start">
                                    <AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" />
                                    <div className="text-red-800">
                                        <strong>Instant Learning:</strong><br />
                                        Algorithms don't wait. They guess your entire personality from your first click.
                                    </div>
                                </div>
                            </div>
                            <button onClick={nextStep} className="mt-6 bg-slate-800 text-white px-6 py-3 rounded-xl font-bold w-full hover:bg-slate-700 shadow-lg">
                                WAIT... THAT'S UNFAIR!
                            </button>
                        </div>
                    )}
                </div>

                {/* YOUR SIDE (Revealed at Step 3) */}
                {step >= 3 && (
                    <div className="flex-1 bg-slate-50 p-6 flex flex-col items-center animate-slide-in-right">
                        <h2 className="text-xl font-bold text-slate-700 mb-4 text-center">
                            YOUR FOOTPRINT
                            <span className="block text-xs font-normal text-slate-500 mt-1">(5 Different Choices)</span>
                        </h2>

                        <div className="w-full max-w-xs space-y-2 mt-4 opacity-75">
                            {CATEGORIES.map(cat => (
                                <div key={cat} className="w-full">
                                    <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
                                        <span>{cat}</span>
                                        <span>{studentStats[cat] || 0}%</span>
                                    </div>
                                    <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500" style={{ width: `${studentStats[cat] || 0}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {step === 3 && (
                            <div className="mt-8 text-center animate-slide-up">
                                <p className="text-lg font-bold text-slate-800 mb-4">
                                    Look at the difference.
                                </p>
                                <p className="text-sm text-slate-600 mb-6 max-w-xs mx-auto">
                                    You gave the app <strong>5 pieces of data</strong>.
                                    Jamie only gave it <strong>1</strong> (by accident).
                                </p>
                                <button onClick={nextStep} className="bg-green-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-green-600 transform hover:scale-105 transition-all">
                                    SO WHO IS TO BLAME?
                                </button>
                            </div>
                        )}

                        {step === 4 && (
                            <div className="mt-12 text-center animate-slide-up w-full max-w-xs">
                                <h3 className="text-lg font-black text-slate-900 mb-4">Why is the label wrong?</h3>

                                <div className="space-y-3">
                                    {/* Option A: Not Enough Data */}
                                    <button
                                        onClick={() => setSelectedAnswer('data')}
                                        disabled={selectedAnswer !== null}
                                        className={`w-full p-4 border-2 rounded-xl text-left transition-all ${selectedAnswer === 'data' ? 'bg-blue-600 border-blue-600 text-white ring-4 ring-blue-200' : 'bg-white border-slate-200 hover:border-blue-500 hover:bg-blue-50'} ${selectedAnswer && selectedAnswer !== 'data' ? 'opacity-50' : ''}`}
                                    >
                                        <span className="font-bold block">It didn't have enough data</span>
                                        <span className="text-xs opacity-80">It judged Jamie based on one tiny moment.</span>
                                    </button>

                                    {/* Option B: Bad Calculator */}
                                    <button
                                        onClick={() => setSelectedAnswer('math')}
                                        disabled={selectedAnswer !== null}
                                        className={`w-full p-4 border-2 rounded-xl text-left transition-all ${selectedAnswer === 'math' ? 'bg-red-600 border-red-600 text-white ring-4 ring-red-200' : 'bg-white border-slate-200 hover:border-red-500 hover:bg-red-50'} ${selectedAnswer && selectedAnswer !== 'math' ? 'opacity-50' : ''}`}
                                    >
                                        <span className="font-bold block">It is a bad calculator</span>
                                        <span className="text-xs opacity-80">The math doesn't make sense.</span>
                                    </button>
                                </div>

                                {/* FEEDBACK & CONTINUE */}
                                {selectedAnswer && (
                                    <div className="mt-6 animate-slide-up">
                                        <div className="bg-slate-800 text-white p-4 rounded-xl text-sm mb-4 leading-relaxed">
                                            {selectedAnswer === 'data' ? (
                                                <p><strong>Exactly.</strong> The algorithm isn't "broken"—it did the math right (100%). But it was <strong>blind</strong> to everything else about Jamie.</p>
                                            ) : (
                                                <p><strong>Actually, the math is perfect.</strong> 1 out of 1 <i>is</i> 100%. The calculator works fine—the <strong>input</strong> was the problem.</p>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => navigate('/activity/3')}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 animate-pulse"
                                        >
                                            CONTINUE TO PREDICTION ➔
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Activity2;
