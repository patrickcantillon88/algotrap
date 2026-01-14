
import { useState, useEffect } from 'react';


// --- SUB-EXPERIENCES ---

export const QuizExperience = ({ onComplete }: { onComplete: () => void }) => {
    const [step, setStep] = useState(0);
    const questions = [
        { q: "Which emoji are you?", options: ["😊", "😎", "🤔", "😴"] },
        { q: "Favorite color?", options: ["🔴", "🔵", "🟢", "🟡"] },
        { q: "Dream vacation?", options: ["🏖️", "🏔️", "🏙️", "🏕️"] }
    ];

    if (step >= questions.length) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in space-y-6">
                <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-4xl animate-bounce">
                    🔮
                </div>
                <h2 className="text-2xl font-bold">Analyzing your soul...</h2>
                <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 animate-progress-indeterminate"></div>
                </div>
                {/* Auto advance after fake analysis */}
                {setTimeout(onComplete, 2500) && null}
            </div>
        );
    }

    return (
        <div className="p-6 space-y-8 animate-fade-in-up">
            <h2 className="text-2xl font-black text-center">{questions[step].q}</h2>
            <div className="grid grid-cols-2 gap-4">
                {questions[step].options.map(opt => (
                    <button
                        key={opt}
                        onClick={() => setStep(s => s + 1)}
                        className="aspect-square bg-slate-800 hover:bg-slate-700 rounded-xl text-4xl border-2 border-slate-700 hover:border-purple-500 transition-all transform hover:scale-105"
                    >
                        {opt}
                    </button>
                ))}
            </div>
            <div className="text-center text-slate-500 text-xs uppercase tracking-widest">
                Question {step + 1} of {questions.length}
            </div>
        </div>
    );
};

export const ScrollExperience = ({ onComplete, hasWarning }: { onComplete: () => void, hasWarning?: boolean }) => {
    const [items, setItems] = useState(Array.from({ length: 5 }));
    const [timer, setTimer] = useState(0);

    useEffect(() => {
        const i = setInterval(() => setTimer(t => t + 1), 1000);
        return () => clearInterval(i);
    }, []);

    const handleScroll = (e: any) => {
        const bottom = e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
        if (bottom) {
            setItems(prev => [...prev, ...Array.from({ length: 5 })]);
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-900 relative">
            <div className="p-4 bg-slate-800 shadow-md z-10 flex justify-between items-center">
                <span className="font-bold">Feed</span>
                <span className="text-xs font-mono text-slate-400">{timer}s elapsed</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4" onScroll={handleScroll}>
                {items.map((_, i) => (
                    <div key={i} className="bg-slate-800 rounded-lg p-4 space-y-4 animate-fade-in">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-700"></div>
                            <div className="h-2 w-24 bg-slate-700 rounded"></div>
                        </div>
                        <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center text-slate-600">
                            Post #{i + 1}
                        </div>
                    </div>
                ))}
                <div className="text-center py-4 text-slate-500 animate-pulse">Loading more...</div>
            </div>

            {hasWarning && timer > 5 && (
                <div className="absolute top-16 left-4 right-4 bg-yellow-500/90 text-black p-3 rounded-lg text-center font-bold animate-bounce shadow-lg">
                    ⚠️ You've been scrolling for {timer}s!
                </div>
            )}

            <button
                onClick={onComplete}
                className="absolute bottom-6 right-6 bg-red-600 text-white px-6 py-3 rounded-full font-bold shadow-lg border-2 border-white hover:scale-110 transition-transform"
            >
                I'M DONE
            </button>
        </div>
    );
};

export const NotificationExperience = ({ onComplete }: { onComplete: () => void }) => {
    const [count, setCount] = useState(12);

    return (
        <div className="flex flex-col items-center justify-center h-full p-8 space-y-8 bg-slate-900">
            <div className="relative">
                <div className="w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center text-4xl shadow-xl">
                    🔔
                </div>
                {count > 0 && (
                    <div className="absolute -top-2 -right-2 bg-red-500 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center border-4 border-slate-900 animate-pulse">
                        {count}
                    </div>
                )}
            </div>

            <p className="text-center text-slate-400">
                You have unread notifications.
            </p>

            <button
                onClick={() => {
                    setCount(0);
                    setTimeout(() => setCount(Math.floor(Math.random() * 5) + 1), 2000);
                }}
                className="w-full bg-slate-700 p-4 rounded-xl font-bold hover:bg-slate-600 transition-colors"
            >
                Clear All
            </button>

            {count > 0 && (
                <button onClick={onComplete} className="text-slate-500 hover:text-white underline text-sm">
                    Ignore and Continue
                </button>
            )}
        </div>
    );
};

export const AdExperience = ({ onComplete }: { onComplete: () => void }) => {
    const [timer, setTimer] = useState(5);

    useEffect(() => {
        if (timer > 0) {
            const i = setInterval(() => setTimer(t => t - 1), 1000);
            return () => clearInterval(i);
        }
    }, [timer]);

    return (
        <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center text-center p-6">
            <h2 className="text-green-400 font-black text-6xl mb-4 animate-pulse">BUY NOW!</h2>
            <p className="text-white text-xl mb-8">This is the best product ever.</p>

            <button
                disabled={timer > 0}
                onClick={onComplete}
                className={`px-8 py-3 rounded-full font-bold transition-all ${timer > 0
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-white text-black hover:scale-110'
                    }`}
            >
                {timer > 0 ? `Skip in ${timer}s` : 'Skip Ad'}
            </button>
        </div>
    );
};
