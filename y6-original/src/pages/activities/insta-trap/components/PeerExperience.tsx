import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import type { AlgorithmModule } from '../../../../types/builder';
import { QuizExperience, ScrollExperience, NotificationExperience, AdExperience } from './Simulations';

interface SessionData {
    modules: AlgorithmModule[];
    metrics: {
        revenue: number;
        happiness: number;
        retention: number;
        score: number;
    };
    sessionId: string;
}

export const PeerExperience = () => {
    const { sessionId } = useParams<{ sessionId: string }>();
    const [algorithm, setAlgorithm] = useState<SessionData | null>(null);
    const [step, setStep] = useState(0);
    const [feedback, setFeedback] = useState<{ manipulated?: boolean; use?: boolean }>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!sessionId) {
            setLoading(false);
            return;
        }

        // Load data from "cloud" (localStorage)
        const data = localStorage.getItem(`algorithm_${sessionId}`);
        if (data) {
            try {
                setAlgorithm(JSON.parse(data));
            } catch (e) {
                console.error("Failed to parse algorithm data", e);
            }
        }
        setLoading(false);
    }, [sessionId]);

    const handleNext = useCallback(() => {
        if (!algorithm || !Array.isArray(algorithm.modules)) return;
        if (step < algorithm.modules.length - 1) {
            setStep(s => s + 1);
        } else {
            setStep(999); // Done
        }
    }, [algorithm, step]);

    const submitFeedback = useCallback((data: typeof feedback) => {
        if (!sessionId) return;
        // Save feedback to "cloud" for the builder to pick up
        localStorage.setItem(`feedback_${sessionId}`, JSON.stringify(data));
        setStep(1000); // Thank you screen
    }, [sessionId]);

    if (loading) return (
        <div className="h-full bg-slate-950 flex items-center justify-center p-8 text-center">
            <div className="space-y-4">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <div className="text-white font-bold opacity-50 uppercase tracking-widest text-xs">Loading Experience...</div>
            </div>
        </div>
    );

    if (!algorithm) return (
        <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-8 text-center space-y-6">
            <div className="text-6xl">🔍</div>
            <h1 className="text-2xl font-black text-white">Session Not Found</h1>
            <p className="text-slate-400">The designer hasn't shared their algorithm yet, or the session has expired.</p>
            <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
                Retry
            </button>
        </div>
    );

    // -- FINAL FEEDBACK FORM --
    if (step === 999) {
        return (
            <div className="h-full bg-slate-900 text-white p-8 flex items-center justify-center">
                <div className="max-w-md w-full space-y-8 animate-fade-in">
                    <div className="text-center space-y-2">
                        <div className="text-4xl">🏁</div>
                        <h1 className="text-3xl font-black">Experience Complete</h1>
                        <p className="text-slate-400">Please provide your honest feedback.</p>
                    </div>

                    <div className="space-y-6 bg-slate-800 p-6 rounded-[2rem] border border-slate-700 shadow-2xl">
                        <div className="space-y-3">
                            <label className="block font-bold text-center text-sm uppercase tracking-wider text-slate-400">Did you feel manipulated?</label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setFeedback({ ...feedback, manipulated: true })}
                                    className={`flex-1 p-6 rounded-2xl border-2 transition-all ${feedback.manipulated === true ? 'bg-red-500/20 border-red-500 scale-105 shadow-lg shadow-red-500/20' : 'bg-slate-900/50 border-slate-700 hover:border-slate-500'}`}
                                >
                                    <div className="text-2xl mb-1">😓</div>
                                    <div className="font-bold">Yes</div>
                                </button>
                                <button
                                    onClick={() => setFeedback({ ...feedback, manipulated: false })}
                                    className={`flex-1 p-6 rounded-2xl border-2 transition-all ${feedback.manipulated === false ? 'bg-green-500/20 border-green-500 scale-105 shadow-lg shadow-green-500/20' : 'bg-slate-900/50 border-slate-700 hover:border-slate-500'}`}
                                >
                                    <div className="text-2xl mb-1">😌</div>
                                    <div className="font-bold">No</div>
                                </button>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="block font-bold text-center text-sm uppercase tracking-wider text-slate-400">Would you use this app?</label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setFeedback({ ...feedback, use: true })}
                                    className={`flex-1 p-6 rounded-2xl border-2 transition-all ${feedback.use === true ? 'bg-indigo-500/20 border-indigo-500 scale-105 shadow-lg shadow-indigo-500/20' : 'bg-slate-900/50 border-slate-700 hover:border-slate-500'}`}
                                >
                                    <div className="text-2xl mb-1">👍</div>
                                    <div className="font-bold">Yes</div>
                                </button>
                                <button
                                    onClick={() => setFeedback({ ...feedback, use: false })}
                                    className={`flex-1 p-6 rounded-2xl border-2 transition-all ${feedback.use === false ? 'bg-slate-700 border-slate-600 scale-105 shadow-lg' : 'bg-slate-900/50 border-slate-700 hover:border-slate-500'}`}
                                >
                                    <div className="text-2xl mb-1">👎</div>
                                    <div className="font-bold">No</div>
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={() => submitFeedback(feedback)}
                            className={`w-full py-4 rounded-xl text-lg font-black transition-all ${Object.keys(feedback).length >= 2 ? 'bg-white text-slate-900 hover:scale-[1.02] shadow-xl' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                            disabled={Object.keys(feedback).length < 2}
                        >
                            SEND TO DESIGNER
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 1000) {
        return (
            <div className="h-full bg-slate-950 flex items-center justify-center text-center p-8">
                <div className="space-y-8 max-w-md animate-fade-in">
                    <div className="text-8xl animate-bounce">👋</div>
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black text-white tracking-tighter">Experience Complete!</h1>
                        <p className="text-slate-400 text-lg leading-relaxed">
                            Thanks for helping! Now please <b>hand the device back</b> to the designer.
                        </p>
                    </div>

                    <button
                        onClick={() => window.location.href = `/activity/12?sessionId=${sessionId}&mode=REFLECT`}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black py-5 rounded-2xl text-xl hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-indigo-500/40"
                    >
                        RETURN DEVICE TO DESIGNER
                    </button>
                </div>
            </div>
        );
    }

    // -- MODULE RENDERER --
    const currentModule = algorithm.modules[step];
    console.log("PeerExperience Render:", { step, currentModule });

    if (!currentModule) {
        return (
            <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-8 text-center space-y-6">
                <div className="text-6xl">⚠️</div>
                <h1 className="text-2xl font-black text-white">Algorithm Error</h1>
                <p className="text-slate-400">This algorithm has no active modules to simulate, or the module index is out of bounds.</p>
                <button
                    onClick={() => window.location.href = `/activity/12?sessionId=${sessionId}&mode=BUILD`}
                    className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
                >
                    Return to Studio
                </button>
            </div>
        );
    }

    return (
        <div className="h-full bg-slate-950 text-white flex flex-col overflow-hidden">
            <div className="flex-1 relative overflow-hidden bg-slate-900">
                {currentModule.simulationType === 'QUIZ' && (
                    <QuizExperience onComplete={handleNext} />
                )}
                {currentModule.simulationType === 'SCROLL' && (
                    <ScrollExperience onComplete={handleNext} />
                )}
                {currentModule.simulationType === 'NOTIFICATION' && (
                    <NotificationExperience onComplete={handleNext} />
                )}
                {currentModule.simulationType === 'AD' && (
                    <AdExperience onComplete={handleNext} />
                )}

                {/* Fallback/Generic Renderer for modules without specific simulations */}
                {(currentModule.simulationType === 'NONE' || !['QUIZ', 'SCROLL', 'NOTIFICATION', 'AD'].includes(currentModule.simulationType || '')) && (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8 animate-fade-in bg-slate-900">
                        <div className="w-24 h-24 bg-slate-800 rounded-[2rem] border-2 border-slate-700 flex items-center justify-center text-5xl shadow-2xl shadow-black/50">
                            {currentModule.type === 'CAPTURE' && '🎣'}
                            {currentModule.type === 'ENGAGE' && '🔥'}
                            {currentModule.type === 'MONETIZE' && '💸'}
                            {currentModule.type === 'ETHICS' && '🛡️'}
                        </div>
                        <div className="space-y-3">
                            <h2 className="text-3xl font-black text-white tracking-tight">{currentModule.label}</h2>
                            <p className="text-slate-400 text-lg max-w-xs mx-auto leading-relaxed">{currentModule.description}</p>
                        </div>

                        <div className="w-full max-w-xs bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-left">
                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Module Active</div>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-300">Background Processing...</span>
                                <div className="flex gap-1">
                                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleNext}
                            className="px-10 py-4 bg-white text-slate-950 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl"
                        >
                            Continue Experience
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
