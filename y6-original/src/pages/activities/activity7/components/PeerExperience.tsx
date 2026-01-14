
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { AlgorithmModule } from '../../../../types/builder';
import { QuizExperience, ScrollExperience, NotificationExperience, AdExperience } from './Simulations';

export const PeerExperience = () => {
    const { sessionId } = useParams();
    const [algorithm, setAlgorithm] = useState<{ modules: AlgorithmModule[] } | null>(null);
    const [step, setStep] = useState(0);
    const [feedback, setFeedback] = useState<any>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load data from "cloud" (localStorage)
        const data = localStorage.getItem(`algorithm_${sessionId}`);
        if (data) {
            setAlgorithm(JSON.parse(data));
        }
        setLoading(false);
    }, [sessionId]);

    const handleNext = () => {
        if (!algorithm) return;
        if (step < algorithm.modules.length - 1) {
            setStep(s => s + 1);
        } else {
            setStep(999); // Done
        }
    };

    const submitFeedback = (data: any) => {
        // Save feedback to "cloud" for the builder to pick up
        localStorage.setItem(`feedback_${sessionId}`, JSON.stringify(data));
        setStep(1000); // Thank you screen
    };

    if (loading) return <div className="text-white p-8">Loading experience...</div>;
    if (!algorithm) return <div className="text-white p-8">Session not found. Please scan the QR code again.</div>;

    // Render Current Module
    const currentModule = algorithm.modules[step];

    // -- FINAL FEEDBACK FORM --
    if (step === 999) {
        return (
            <div className="min-h-screen bg-slate-900 text-white p-8 flex items-center justify-center">
                <div className="max-w-md w-full space-y-8">
                    <h1 className="text-3xl font-black text-center">Experience Complete</h1>
                    <div className="space-y-6 bg-slate-800 p-6 rounded-2xl border border-slate-700">
                        <div className="space-y-2">
                            <label className="block font-bold">Did you feel manipulated?</label>
                            <div className="flex gap-4">
                                <button onClick={() => setFeedback({ ...feedback, manipulated: true })} className={`flex-1 p-4 rounded-xl border-2 ${feedback.manipulated === true ? 'bg-red-500/20 border-red-500' : 'border-slate-600'}`}>😓 Yes</button>
                                <button onClick={() => setFeedback({ ...feedback, manipulated: false })} className={`flex-1 p-4 rounded-xl border-2 ${feedback.manipulated === false ? 'bg-green-500/20 border-green-500' : 'border-slate-600'}`}>😌 No</button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block font-bold">Would you use this app?</label>
                            <div className="flex gap-4">
                                <button onClick={() => setFeedback({ ...feedback, use: true })} className={`flex-1 p-4 rounded-xl border-2 ${feedback.use === true ? 'bg-indigo-500/20 border-indigo-500' : 'border-slate-600'}`}>👍 Yes</button>
                                <button onClick={() => setFeedback({ ...feedback, use: false })} className={`flex-1 p-4 rounded-xl border-2 ${feedback.use === false ? 'bg-slate-700 border-slate-600' : 'border-slate-600'}`}>👎 No</button>
                            </div>
                        </div>

                        <button
                            onClick={() => submitFeedback(feedback)}
                            className="w-full bg-white text-slate-900 font-black py-4 rounded-xl text-lg hover:scale-105 transition-transform"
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
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-center p-8">
                <div className="space-y-4">
                    <div className="text-6xl animate-bounce">👋</div>
                    <h1 className="text-2xl font-bold text-white">Thanks for helping!</h1>
                    <p className="text-slate-400">Please return the device to the designer.</p>
                </div>
            </div>
        );
    }

    // -- MODULE RENDERER --
    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">
            <div className="flex-1 relative overflow-hidden">
                {currentModule.type === 'CAPTURE' && (
                    <QuizExperience onComplete={handleNext} />
                )}
                {currentModule.id.includes('scroll') && (
                    <ScrollExperience onComplete={handleNext} hasWarning={algorithm.modules.some(m => m.id === 'ethics_limit')} />
                )}
                {currentModule.id.includes('dots') && (
                    <NotificationExperience onComplete={handleNext} />
                )}
                {currentModule.id.includes('ads') && (
                    <AdExperience onComplete={handleNext} />
                )}
                {/* Fallback for others */}
                {(!['CAPTURE', 'scroll', 'dots', 'ads'].some(k => currentModule.id.includes(k))) && (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-6">
                        <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center text-3xl">
                            🧩
                        </div>
                        <h2 className="text-xl font-bold">{currentModule.label}</h2>
                        <p className="text-slate-400">{currentModule.description}</p>
                        <button onClick={handleNext} className="px-6 py-2 bg-slate-700 rounded-lg">Continue</button>
                    </div>
                )}
            </div>
        </div>
    );
};
