
import { useState } from 'react';


export const Reflection = ({
    partnerFeedback,
    metrics,
    onComplete
}: {
    partnerFeedback: any,
    metrics: any,
    onComplete: () => void
}) => {
    const [step, setStep] = useState(0);
    const [reflections, setReflections] = useState({
        intent: '',
        surprise: '',
        change: '',
        ethics: ''
    });

    const handleReflect = (key: string, val: string) => {
        setReflections({ ...reflections, [key]: val });
    };

    return (
        <div className="absolute inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-8 overflow-y-auto">
            <div className="max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px] animate-fade-in-up">

                {/* LEFT: DATA DASHBOARD */}
                <div className="w-full md:w-1/3 bg-slate-800 p-8 border-r border-slate-700 flex flex-col">
                    <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-8">The Results</h2>

                    <div className="space-y-8 flex-1">
                        <div>
                            <span className="text-slate-400 text-sm block mb-1">Your Design Goal</span>
                            <div className="text-2xl font-black text-white">
                                {metrics.revenue > 80 ? 'Maximize Profit 💰' : metrics.happiness > 80 ? 'User Joy 😊' : 'Balanced Approach ⚖️'}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-slate-700/50 p-4 rounded-xl">
                                <span className="text-xs text-slate-400 uppercase">Partner's Experience</span>
                                <div className="mt-2 flex items-center gap-3">
                                    {partnerFeedback?.manipulated
                                        ? <span className="text-red-400 font-bold text-lg flex items-center gap-2">😓 Felt Manipulated</span>
                                        : <span className="text-green-400 font-bold text-lg flex items-center gap-2">😌 Felt Respected</span>
                                    }
                                </div>
                            </div>

                            <div className="bg-slate-700/50 p-4 rounded-xl">
                                <span className="text-xs text-slate-400 uppercase">Would They Use It?</span>
                                <div className="mt-2 text-white font-bold text-lg">
                                    {partnerFeedback?.use ? '👍 YES' : '👎 NO'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT: REFLECTION FORM */}
                <div className="w-full md:w-2/3 p-8 md:p-12 relative flex flex-col">
                    {step === 0 && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-3xl font-black text-white">Time to Reflect.</h2>
                            <p className="text-slate-400 text-lg">
                                You saw the data. Now let's think about the human impact.
                            </p>

                            <div className="space-y-4">
                                <label className="block font-bold text-slate-300">
                                    1. Your partner said they {partnerFeedback?.manipulated ? 'felt manipulated' : 'did not feel manipulated'}.
                                    Does this surprise you based on what you built?
                                </label>
                                <textarea
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    rows={3}
                                    placeholder="I was expecting..."
                                    value={reflections.surprise}
                                    onChange={e => handleReflect('surprise', e.target.value)}
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="block font-bold text-slate-300">
                                    2. If you had to remove one "trap" to make it more ethical, what would you cut?
                                </label>
                                <textarea
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                    rows={3}
                                    placeholder="I would remove..."
                                    value={reflections.change}
                                    onChange={e => handleReflect('change', e.target.value)}
                                />
                            </div>

                            <button
                                disabled={!reflections.surprise || !reflections.change}
                                onClick={() => setStep(1)}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto block"
                            >
                                Next Step →
                            </button>
                        </div>
                    )}

                    {step === 1 && (
                        <div className="space-y-8 animate-fade-in flex flex-col justify-center h-full text-center">
                            <div className="w-20 h-20 bg-yellow-500/20 text-yellow-500 rounded-full flex items-center justify-center mx-auto text-4xl mb-4">
                                🏆
                            </div>
                            <h2 className="text-4xl font-black text-white">Algorithm Hall of Fame</h2>
                            <p className="text-slate-400">
                                Here is how you compare to the class averages (simulated).
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                    <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">Most Profitable</h3>
                                    <div className="font-bold text-green-400 text-xl">$12.50/user</div>
                                    <div className="text-xs text-slate-500 mt-1">"The Money Sponge"</div>
                                </div>
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                    <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">Happiest Users</h3>
                                    <div className="font-bold text-orange-400 text-xl">⭐⭐⭐⭐⭐</div>
                                    <div className="text-xs text-slate-500 mt-1">"Good Vibes Only"</div>
                                </div>
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 scale-105 shadow-xl shadow-indigo-500/10 border-indigo-500/50 bg-indigo-900/10">
                                    <h3 className="text-indigo-400 text-xs font-bold uppercase mb-2">You</h3>
                                    <div className="font-bold text-white text-xl">${metrics.revenue.toFixed(2)} / {metrics.score} Eth</div>
                                    <div className="text-xs text-slate-500 mt-1">Balanced Creator</div>
                                </div>
                            </div>

                            <button
                                onClick={onComplete}
                                className="bg-white text-slate-900 px-8 py-4 rounded-xl font-black text-lg hover:scale-105 transition-transform w-full md:w-auto mx-auto shadow-xl"
                            >
                                FINISH PROJECT →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
