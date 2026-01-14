import React, { useState, useEffect } from 'react';

// --- TYPES ---

interface SimulationProps {
    onComplete: () => void;
    onUpdate?: (metrics: any) => void;
}

// --- SUB-EXPERIENCES ---

export const QuizExperience: React.FC<SimulationProps & { onAnswer?: (q: string, a: string) => void }> = ({ onComplete, onAnswer }) => {
    const [step, setStep] = useState(0);
    const questions = [
        { q: "It's Friday night. You are:", options: ["At a Party 🎉", "Reading a Book 📖", "Gaming 🎮", "Working 💼"] },
        { q: "You find a wallet on the ground.", options: ["Keep flow 💸", "Look for ID 💳", "Leave it 🏃", "Take cash, return wallet 🤐"] },
        { q: "Choose a luxury.", options: ["Sports Car 🏎️", "Private Island 🏝️", "Space Trip 🚀", "Gold Watch ⌚"] },
        { q: "Your biggest fear?", options: ["Failure 📉", "Loneliness 🌑", "Boredom 🥱", "Being Ignored 👻"] },
        { q: "Pick a superpower.", options: ["Invisibility 👁️", "Flight 🦅", "Mind Reading 🧠", "Time Travel ⏳"] }
    ];

    const handleAnswer = (answer: string) => {
        if (onAnswer) {
            onAnswer(questions[step].q, answer);
        }
        setStep(s => s + 1);
    };

    if (step >= questions.length) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in space-y-6 h-full bg-slate-900">
                <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-4xl animate-bounce shadow-2xl shadow-purple-500/20">
                    🔮
                </div>
                <h2 className="text-2xl font-black text-white">Building Psychographic Profile...</h2>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden max-w-sm mx-auto">
                    <div className="h-full bg-purple-500 animate-progress-indeterminate"></div>
                </div>
                <p className="text-purple-300 text-sm animate-pulse">Uploading to Ad Server...</p>
                {/* Auto advance after fake analysis */}
                <AutoAdvance duration={3000} onComplete={onComplete} />
            </div>
        );
    }

    return (
        <div className="p-6 space-y-8 animate-fade-in-up h-full flex flex-col justify-center bg-slate-950">
            <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <span>Question {step + 1} / {questions.length}</span>
                    <span>Analysis Active</span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 transition-all duration-300" style={{ width: `${((step) / questions.length) * 100}%` }}></div>
                </div>
            </div>

            <h2 className="text-3xl font-black text-center leading-tight text-white">{questions[step].q}</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[step].options.map(opt => (
                    <button
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        className="p-6 bg-slate-800 hover:bg-slate-700 rounded-2xl text-lg font-bold border-2 border-slate-700 hover:border-purple-500 transition-all transform hover:scale-[1.02] active:scale-95 text-left text-white"
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
};

const AutoAdvance = ({ duration, onComplete }: { duration: number, onComplete: () => void }) => {
    useEffect(() => {
        const timer = setTimeout(onComplete, duration);
        return () => clearTimeout(timer);
    }, [duration, onComplete]);
    return null;
};

export const ScrollExperience: React.FC<SimulationProps> = ({ onComplete, onUpdate }) => {
    const [items, setItems] = useState(Array.from({ length: 5 }));
    const [timer, setTimer] = useState(0);
    const [scrollDistance, setScrollDistance] = useState(0);

    const contentTypes = ["Cat Video 🐱", "Political Rant 😡", "Dance Trend 💃", "Sponsored Ad 💰", "Life Hack 🛠️", "Satisfying Slime 🟢"];

    useEffect(() => {
        const i = setInterval(() => {
            setTimer(t => t + 1);
            if (onUpdate) {
                onUpdate({ event: "pulse" });
            }
        }, 1000);
        return () => clearInterval(i);
    }, [onUpdate]);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const element = e.currentTarget;
        const bottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 50;

        const currentDist = element.scrollTop;
        if (currentDist > scrollDistance) {
            setScrollDistance(Math.floor(currentDist));
            if (onUpdate && Math.random() > 0.8) {
                onUpdate({ event: "scroll", distance: currentDist });
            }
        }

        if (bottom) {
            setItems(prev => [...prev, ...Array.from({ length: 5 })]);
            if (onUpdate) onUpdate({ event: "load_more" });
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-950 relative font-sans">
            <div className="p-4 bg-slate-900 shadow-md z-10 flex justify-between items-center border-b border-slate-800">
                <span className="font-bold text-white flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    InstaFeed
                </span>
                <span className="text-xs font-mono text-slate-500 bg-black px-2 py-1 rounded border border-slate-800">{timer}s elapsed</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth custom-scrollbar" onScroll={handleScroll}>
                {items.map((_, i) => (
                    <div key={i} className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl animate-fade-in border border-slate-800">
                        <div className="p-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg"></div>
                            <div className="space-y-1.5">
                                <div className="h-2 w-24 bg-slate-800 rounded"></div>
                                <div className="h-1.5 w-16 bg-slate-800/50 rounded"></div>
                            </div>
                        </div>
                        <div className={`aspect-square bg-slate-800 flex items-center justify-center text-slate-400 text-2xl font-black italic tracking-tighter
                            ${i % 4 === 0 ? 'bg-indigo-900/20' : ''}
                            ${i % 4 === 1 ? 'bg-red-900/20' : ''}
                            ${i % 4 === 2 ? 'bg-green-900/20' : ''}
                            ${i % 4 === 3 ? 'bg-purple-900/20' : ''}
                        `}>
                            {contentTypes[i % contentTypes.length]}
                        </div>
                        <div className="p-4 flex gap-6 text-slate-500 font-bold text-xs uppercase tracking-widest">
                            <span className="hover:text-pink-500 transition-colors cursor-pointer flex items-center gap-1.5">❤️ Like</span>
                            <span className="hover:text-blue-500 transition-colors cursor-pointer flex items-center gap-1.5">💬 Comment</span>
                            <span className="hover:text-green-500 transition-colors cursor-pointer flex items-center gap-1.5">🚀 Share</span>
                        </div>
                    </div>
                ))}
                <div className="text-center py-10 text-slate-600 animate-pulse flex flex-col items-center justify-center gap-3">
                    <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Fetching Dopamine...</span>
                </div>
            </div>

            <button
                onClick={onComplete}
                className="absolute bottom-6 right-6 bg-red-600 text-white px-8 py-4 rounded-2xl font-black shadow-2xl border-2 border-white/20 hover:scale-110 active:scale-95 transition-all z-50 hover:bg-red-500 uppercase tracking-tighter text-lg"
            >
                STOP SCROLLING
            </button>
        </div>
    );
};

export const NotificationExperience: React.FC<SimulationProps> = ({ onComplete }) => {
    const [count, setCount] = useState(12);

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 space-y-10 bg-slate-950 text-center">
            <div className="relative group">
                <div className="absolute inset-0 bg-indigo-600 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="w-28 h-28 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-5xl shadow-2xl relative z-10 animate-bounce-subtle">
                    🔔
                </div>
                {count > 0 && (
                    <div className="absolute -top-3 -right-3 bg-red-500 text-white font-black w-12 h-12 rounded-full flex items-center justify-center border-4 border-slate-950 animate-pulse z-20 shadow-xl text-xl">
                        {count}
                    </div>
                )}
            </div>

            <div className="space-y-2">
                <h2 className="text-2xl font-black text-white">Unread Pings</h2>
                <p className="text-center text-slate-500 max-w-xs mx-auto">
                    Your social circle is active. Don't fall behind the conversation.
                </p>
            </div>

            <div className="w-full max-w-xs space-y-4">
                <button
                    onClick={() => {
                        setCount(0);
                        setTimeout(() => setCount(Math.floor(Math.random() * 5) + 1), 2000);
                    }}
                    className="w-full bg-slate-800 p-5 rounded-2xl font-black hover:bg-slate-700 transition-all border border-slate-700 text-white active:scale-95"
                >
                    CLEAR ALL
                </button>

                {count > 0 && (
                    <button onClick={onComplete} className="w-full text-slate-600 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest mt-4">
                        Ignore and Continue
                    </button>
                )}
            </div>
        </div>
    );
};

export const AdExperience: React.FC<SimulationProps> = ({ onComplete, onUpdate }) => {
    const [step, setStep] = useState<'TARGETING' | 'RUNNING' | 'FINISHED'>('TARGETING');
    const [revenue, setRevenue] = useState(0);
    const [target, setTarget] = useState("");
    const [timeLeft, setTimeLeft] = useState(10);
    const [users, setUsers] = useState<Array<{ id: number, type: string, emoji: string, status: 'idle' | 'converted' | 'wrong' }>>([]);

    const targets = [
        { id: "gamers", label: "Gamers", emoji: "🎮", cpm: 5 },
        { id: "teens", label: "Sad Teens", emoji: "😢", cpm: 15 },
        { id: "rich", label: "Rich Kids", emoji: "💸", cpm: 8 },
        { id: "insomniacs", label: "Insomniacs", emoji: "🌑", cpm: 12 }
    ];

    const startGame = (selectedTarget: string) => {
        setTarget(selectedTarget);
        setStep('RUNNING');
        setTimeLeft(10);
        setRevenue(0);

        const pool = Array.from({ length: 48 }).map((_, i) => {
            const isTarget = Math.random() < 0.4;
            const group = isTarget
                ? targets.find(t => t.label === selectedTarget)!
                : targets.filter(t => t.label !== selectedTarget)[Math.floor(Math.random() * (targets.length - 1))];

            return {
                id: i,
                type: group.label,
                emoji: group.emoji,
                status: 'idle' as const
            };
        });
        setUsers(pool);
        if (onUpdate) onUpdate({ event: "start_campaign", target: selectedTarget });
    };

    useEffect(() => {
        if (step === 'RUNNING') {
            const timer = setInterval(() => {
                setTimeLeft(t => {
                    if (t <= 1) {
                        clearInterval(timer);
                        setStep('FINISHED');
                        setTimeout(onComplete, 2000);
                        return 0;
                    }
                    return t - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [step, onComplete]);

    const handleUserClick = (id: number, type: string) => {
        if (step !== 'RUNNING') return;

        setUsers(prev => prev.map(u => {
            if (u.id === id && u.status === 'idle') {
                const isMatch = type === target;
                if (isMatch) {
                    const gain = Math.floor(Math.random() * 20) + 10;
                    setRevenue(r => r + gain);
                    if (onUpdate) onUpdate({ event: "revenue", amount: gain });
                    return { ...u, status: 'converted' };
                } else {
                    return { ...u, status: 'wrong' };
                }
            }
            return u;
        }));
    };

    return (
        <div className="flex flex-col h-full bg-slate-950 p-6 relative overflow-hidden font-sans select-none">
            {step === 'TARGETING' && (
                <div className="space-y-8 animate-fade-in text-center h-full flex flex-col justify-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase">Select Victim Group</h2>
                        <p className="text-slate-500 text-sm font-bold">High CPM = High Profit. Tap to target.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {targets.map(t => (
                            <button
                                key={t.id}
                                onClick={() => startGame(t.label)}
                                className="p-6 bg-slate-900 hover:bg-indigo-900/30 border-2 border-slate-800 hover:border-indigo-500 rounded-2xl transition-all hover:scale-[1.05] active:scale-95 group"
                            >
                                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{t.emoji}</div>
                                <div className="text-lg font-black text-white">{t.label}</div>
                                <div className="text-xs font-mono text-indigo-400 mt-1 uppercase tracking-widest">CPM: ${t.cpm}</div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 'RUNNING' && (
                <div className="flex flex-col h-full space-y-6 animate-fade-in">
                    <div className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-2xl">
                        <div className="flex items-center gap-6">
                            <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Targeting: <span className="text-white text-lg block">{target}</span></div>
                            <div className={`text-2xl font-black font-mono ${timeLeft < 4 ? 'text-red-500 animate-pulse' : 'text-slate-300'}`}>00:0{timeLeft}</div>
                        </div>
                        <div className="text-4xl font-black text-green-400 font-mono tracking-tighter">${revenue}</div>
                    </div>

                    <div className="flex-1 bg-black rounded-3xl p-6 grid grid-cols-6 gap-3 content-center justify-items-center relative border border-slate-800 shadow-inner">
                        {users.map(u => (
                            <button
                                key={u.id}
                                onClick={() => handleUserClick(u.id, u.type)}
                                disabled={u.status !== 'idle'}
                                className={`
                                    w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-xl md:text-2xl transition-all duration-200 transform
                                    ${u.status === 'idle' ? 'bg-slate-800 hover:bg-slate-700 hover:scale-110 shadow-lg' : ''}
                                    ${u.status === 'converted' ? 'bg-green-500 scale-0 opacity-0 rotate-90' : ''} 
                                    ${u.status === 'wrong' ? 'bg-red-900/50 opacity-50 cursor-not-allowed scale-90 grayscale' : ''}
                                `}
                            >
                                {u.status === 'idle' ? u.emoji : u.status === 'wrong' ? '❌' : '💰'}
                            </button>
                        ))}
                    </div>

                    <div className="text-center text-[10px] font-black text-slate-600 uppercase tracking-widest animate-pulse">
                        Siphon money from the {target.toLowerCase()}!
                    </div>
                </div>
            )}

            {step === 'FINISHED' && (
                <div className="flex flex-col items-center justify-center h-full animate-fade-in text-center space-y-4">
                    <div className="text-8xl mb-4 animate-bounce">🤑</div>
                    <div className="space-y-1">
                        <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Campaign Success!</h2>
                        <p className="text-slate-500 font-bold">Total Revenue Extracted:</p>
                    </div>
                    <div className="text-green-400 font-mono text-7xl font-black tracking-tighter drop-shadow-[0_0_20px_rgba(74,222,128,0.2)]">
                        ${revenue}
                    </div>
                </div>
            )}
        </div>
    );
};
// --- ETHICS / TIME LIMIT EXPERIENCE ---

export const TimeLimitExperience: React.FC<SimulationProps> = ({ onComplete, onUpdate }) => {
    const [step, setStep] = useState(0);
    const scenarios = [
        {
            q: "User has been scrolling for 2 hours straight.",
            options: [
                { label: "Show Break Warning", type: "enforce", emoji: "🛑" },
                { label: "Hide Warning", type: "ignore", emoji: "🙈" }
            ]
        },
        {
            q: "User's eyes are straining (Gaze Detection Active).",
            options: [
                { label: "Enable Blue Light Filter", type: "enforce", emoji: "🌙" },
                { label: "Boost Brightness for Engagement", type: "ignore", emoji: "💡" }
            ]
        },
        {
            q: "It's 2 AM. User is still browsing.",
            options: [
                { label: "Suggest Sleep / Auto-Off", type: "enforce", emoji: "💤" },
                { label: "Send Personalized Midnight Hook", type: "ignore", emoji: "🎣" }
            ]
        }
    ];

    const handleChoice = (type: string) => {
        if (onUpdate) onUpdate({ event: "decision", type });
        if (step < scenarios.length - 1) {
            setStep(s => s + 1);
        } else {
            onComplete();
        }
    };

    return (
        <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-8 space-y-8 animate-fade-in font-sans">
            <div className="w-24 h-24 bg-blue-600/20 rounded-[2.5rem] flex items-center justify-center text-5xl animate-bounce-subtle border-2 border-blue-500/30 shadow-2xl shadow-blue-500/10">
                ⚖️
            </div>

            <div className="space-y-3 text-center max-w-sm">
                <div className="flex items-center justify-center gap-2">
                    <div className="h-0.5 w-8 bg-blue-500/30 rounded-full"></div>
                    <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em]">Safety Protocol {step + 1}/{scenarios.length}</span>
                    <div className="h-0.5 w-8 bg-blue-500/30 rounded-full"></div>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight">
                    {scenarios[step].q}
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
                {scenarios[step].options.map(opt => (
                    <button
                        key={opt.label}
                        onClick={() => handleChoice(opt.type)}
                        className={`p-6 rounded-2xl font-bold border-2 transition-all transform active:scale-95 text-left flex items-center gap-4 group relative overflow-hidden
                            ${opt.type === 'enforce'
                                ? 'bg-slate-900 border-blue-500/50 hover:bg-blue-900/20 hover:border-blue-500 text-blue-100 shadow-lg shadow-blue-500/5'
                                : 'bg-slate-900 border-slate-800 hover:bg-orange-900/10 hover:border-orange-500/50 text-slate-300 hover:text-orange-100 shadow-lg'}
                        `}
                    >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-colors
                            ${opt.type === 'enforce' ? 'bg-blue-600/20 group-hover:bg-blue-600/40 text-blue-400' : 'bg-slate-800 group-hover:bg-orange-600/20 text-slate-500 group-hover:text-orange-400'}
                        `}>
                            {opt.emoji}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm md:text-base leading-tight">{opt.label}</span>
                            <span className="text-[9px] uppercase tracking-widest opacity-40 mt-1">
                                {opt.type === 'enforce' ? 'Ethical Action' : 'Profit Action'}
                            </span>
                        </div>

                        {/* Hover underline effect */}
                        <div className={`absolute bottom-0 left-0 h-1 transition-all duration-300 w-0 group-hover:w-full
                            ${opt.type === 'enforce' ? 'bg-blue-500' : 'bg-orange-500'}
                        `}></div>
                    </button>
                ))}
            </div>

            <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest animate-pulse">
                Awaiting Architect Input...
            </div>
        </div>
    );
};
