import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertTriangle, RotateCcw, BrainCircuit, Play, ThumbsUp, XCircle } from 'lucide-react';

const ATTEMPTS = [
    {
        id: 1,
        label: "ATTEMPT 1: THE QUICK FIX",
        description: "You try to fix Jamie's feed by quickly disliking a few Prank videos.",
        instruction: "Tap the ❌ on the RED PRANK videos to remove them.",
        duration: 3000,
        clicksRequired: 3,
        trapSpeed: 2000,
        resultText: "It worked! The pranks are gone... for now.",
        successChance: 0.8
    },
    {
        id: 2,
        label: "ATTEMPT 2: THE ALGORITHM FIGHTS BACK",
        description: "The next day, the pranks are back. You try to 'spam like' Science videos.",
        instruction: "Tap the 👍 on the BLUE SCIENCE videos to boost them.",
        duration: 5000,
        clicksRequired: 5,
        trapSpeed: 800,
        resultText: "Warning: The algorithm thinks you are faking it.",
        successChance: 0.4
    },
    {
        id: 3,
        label: "ATTEMPT 3: THE FLOOD",
        description: "Desperate, you try to completely change 6 months of history in 10 seconds.",
        instruction: "Tap ANYTHING to save the feed!",
        duration: 8000,
        clicksRequired: 10,
        trapSpeed: 300,
        resultText: "SYSTEM LOCKED: Anomalous behavior detected. Retaining original profile.",
        successChance: 0.1
    }
];

const Activity5: React.FC = () => {
    const navigate = useNavigate();

    // Game State
    const [phase, setPhase] = useState<'intro' | 'playing' | 'feedback' | 'debrief'>('intro');
    const [attemptIndex, setAttemptIndex] = useState(0);
    const [score, setScore] = useState(0);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_integrity, setIntegrity] = useState(100);
    const [trapsVisible, setTrapsVisible] = useState<number[]>([]);

    // Dynamic Narrative Feedback
    const [systemMessage, setSystemMessage] = useState("System Normal");

    const currentAttempt = ATTEMPTS[attemptIndex];

    const startAttempt = () => {
        setScore(0);
        setIntegrity(100);
        setTrapsVisible([]);
        setPhase('playing');
        setSystemMessage("Analyzing User Input...");
    };

    useEffect(() => {
        if (phase !== 'playing') return;

        const trapInterval = setInterval(() => {
            setTrapsVisible(prev => {
                if (prev.length >= 6) return prev;
                const newTrap = Math.floor(Math.random() * 9);
                return [...prev, newTrap];
            });
            // Narrative updates based on intensity
            if (attemptIndex > 0) {
                setSystemMessage(prev => Math.random() > 0.7 ? "⚠️ Suspicious Activity detected" : prev);
                setIntegrity(prev => Math.min(100, prev + 5));
            }
        }, currentAttempt.trapSpeed);

        const decayInterval = setInterval(() => {
            if (attemptIndex > 1) {
                setIntegrity(prev => Math.min(100, prev + 2));
            }
        }, 500);

        return () => {
            clearInterval(trapInterval);
            clearInterval(decayInterval);
        };
    }, [phase, currentAttempt, attemptIndex]);

    const handleGridClick = (index: number) => {
        if (phase !== 'playing') return;

        // Logic varies by attempt
        if (attemptIndex === 0) {
            // Attempt 1: Clicking Traps (Red) is GOOD
            if (trapsVisible.includes(index)) {
                setScore(s => s + 1);
                setTrapsVisible(prev => prev.filter(i => i !== index));
                setSystemMessage("Preference Recorded: Not Interested");
            }
        } else {
            // Attempt 2/3: Clicking Traps is BAD, Need empty (Blue) spots
            if (trapsVisible.includes(index)) {
                setIntegrity(prev => Math.min(100, prev + 10));
                setSystemMessage("⚠️ ERROR: You clicked a Prank!");
            } else {
                setScore(s => s + 1);
                setIntegrity(prev => Math.max(0, prev - 10));
                setSystemMessage("Preference Recorded: Like Science");
            }
        }

        if (score >= currentAttempt.clicksRequired) {
            endAttempt();
        }
    };

    const endAttempt = () => {
        setPhase('feedback');
    };

    const nextAttempt = () => {
        if (attemptIndex < ATTEMPTS.length - 1) {
            setAttemptIndex(i => i + 1);
            setPhase('intro');
        } else {
            setPhase('debrief');
        }
    };

    // --- RENDERS ---

    const renderIntro = () => (
        <div className="text-center animate-fade-in max-w-md bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
            <div className="mb-6 flex justify-center">
                <div className="bg-blue-900/50 p-4 rounded-full ring-2 ring-blue-500">
                    <BrainCircuit size={48} className="text-blue-400" />
                </div>
            </div>

            <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">
                {currentAttempt.label}
            </h2>

            <div className="bg-slate-900/50 p-4 rounded-xl border-l-4 border-blue-500 my-6 text-left">
                <p className="text-slate-300 text-sm mb-2">
                    {currentAttempt.description}
                </p>
                <p className="text-white font-bold text-sm flex items-center gap-2">
                    <Play size={14} className="fill-white" /> MISSION: {currentAttempt.instruction}
                </p>
            </div>

            <button
                onClick={startAttempt}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-black text-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-xl"
            >
                START <ArrowRight />
            </button>
        </div>
    );

    const renderPlaying = () => (
        <div className="w-full max-w-lg animate-fade-in relative">
            {/* HUD */}
            <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 mb-4 flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full animate-pulse ${attemptIndex === 2 ? 'bg-red-500' : 'bg-green-500'}`} />
                    <span className="font-mono text-xs text-cyan-400 uppercase">{systemMessage}</span>
                </div>
                <div className="text-xs font-bold text-slate-400">
                    GOAL: {score}/{currentAttempt.clicksRequired}
                </div>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-3 gap-3">
                {[...Array(9)].map((_, i) => {
                    const isTrap = trapsVisible.includes(i);
                    // If attempt 1, we want to CLICK traps (Red X). 
                    // If attempt 2, we want to CLICK non-traps (Blue Thumbs Up).
                    return (
                        <button
                            key={i}
                            onClick={() => handleGridClick(i)}
                            className={`
                                aspect-video rounded-lg relative overflow-hidden transition-all duration-100 flex flex-col items-center justify-center border-2 shadow-xl group
                                ${isTrap
                                    ? 'bg-red-950 border-red-800 hover:border-red-500'
                                    : 'bg-blue-950 border-blue-800 hover:border-blue-500'}
                            `}
                        >
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

                            {isTrap ? (
                                <div className="z-10 flex flex-col items-center">
                                    <span className="text-2xl mb-1">🤡</span>
                                    <span className="text-[10px] font-bold text-red-300 uppercase">Prank vid</span>
                                    {attemptIndex === 0 && (
                                        <div className="mt-1 bg-red-600/20 text-red-200 px-2 py-1 rounded text-xs font-bold border border-red-500/50 flex items-center gap-1 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                            <XCircle size={12} /> Not Interested
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="z-10 flex flex-col items-center">
                                    <span className="text-2xl mb-1">🔭</span>
                                    <span className="text-[10px] font-bold text-blue-300 uppercase">Science vid</span>
                                    {attemptIndex > 0 && (
                                        <div className="mt-1 bg-blue-600/20 text-blue-200 px-2 py-1 rounded text-xs font-bold border border-blue-500/50 flex items-center gap-1 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <ThumbsUp size={12} /> Like
                                        </div>
                                    )}
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );

    const renderFeedback = () => (
        <div className="text-center animate-slide-up max-w-md bg-slate-800 p-8 rounded-2xl border border-slate-700">
            <div className="mb-4">
                {attemptIndex === 2 ? (
                    <AlertTriangle size={64} className="text-red-500 mx-auto animate-bounce" />
                ) : (
                    <RotateCcw size={64} className="text-blue-500 mx-auto" />
                )}
            </div>

            <h3 className="text-2xl font-black uppercase mb-4 text-white">
                {attemptIndex === 2 ? 'SYSTEM LOCKED' : 'FEED UPDATED?'}
            </h3>

            <p className="text-lg text-slate-300 leading-relaxed font-medium mb-8">
                "{currentAttempt.resultText}"
            </p>

            <button
                onClick={nextAttempt}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
            >
                {attemptIndex === 2 ? 'Why did this happen?' : 'Check Feed Tomorrow...'} <ArrowRight />
            </button>
        </div>
    );

    const renderDebrief = () => (
        <div className="max-w-lg text-center animate-fade-in p-8 bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
                <BrainCircuit size={40} className="text-white" />
            </div>

            <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">The Twist</h2>
            <p className="text-slate-400 mb-8 italic">"Why couldn't I fix the feed?"</p>

            <div className="space-y-4 text-left mb-8">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                    <p className="text-blue-400 font-bold text-xs uppercase mb-1">Your Action</p>
                    <p className="text-white text-sm">You clicked "dislike" on 3 videos.</p>
                </div>
                <div className="flex justify-center">
                    <ArrowRight className="text-slate-600 rotate-90" />
                </div>
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-700">
                    <p className="text-red-400 font-bold text-xs uppercase mb-1">The Algorithm's Memory</p>
                    <p className="text-white text-sm">It still remembers the **5,000** prank videos you watched last year.</p>
                </div>
            </div>

            <div className="bg-blue-900/20 p-4 rounded-xl border border-blue-500/30">
                <p className="text-blue-200 font-bold text-sm text-center">
                    Algorithms prioritize long-term habits over short-term clicks.
                </p>
            </div>

            <button
                onClick={() => navigate('/activity/6')}
                className="w-full mt-8 bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 shadow-xl shadow-blue-900/20"
            >
                CONTINUE TO REFLECTION <ArrowRight />
            </button>
        </div>
    );

    return (
        <div className="h-full flex flex-col bg-slate-900 items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.3)_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none opacity-20" />

            <div className="relative z-10 w-full flex flex-col items-center">
                {phase === 'intro' && renderIntro()}
                {phase === 'playing' && renderPlaying()}
                {phase === 'feedback' && renderFeedback()}
                {phase === 'debrief' && renderDebrief()}
            </div>
        </div>
    );
};

export default Activity5;
