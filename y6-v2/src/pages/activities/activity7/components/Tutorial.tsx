
import { useState } from 'react';
import { TrendingUp, Shield, Users, ArrowRight, Zap, Target } from 'lucide-react';

export const Tutorial = ({ onComplete }: { onComplete: () => void }) => {
    const [step, setStep] = useState(0);

    const steps = [
        {
            title: "Your Mission",
            icon: <Target size={64} className="text-indigo-400" />,
            content: (
                <div className="space-y-4 text-center">
                    <p className="text-lg">
                        You have been trapped by algorithms before. <br />
                        <strong className="text-white">Now, you are the boss.</strong>
                    </p>
                    <p className="text-slate-400">
                        Your goal is to build an algorithm for a new app called
                        <span className="text-indigo-400 font-bold"> InstaTrap</span>.
                    </p>
                </div>
            )
        },
        {
            title: "The 3 Goals",
            icon: <TrendingUp size={64} className="text-green-400" />,
            content: (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left w-full">
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <div className="text-green-400 font-bold mb-1 flex items-center gap-2">
                            <TrendingUp size={16} /> Revenue
                        </div>
                        <p className="text-xs text-slate-400">
                            Money made from ads. If users don't see ads, you don't eat.
                        </p>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <div className="text-orange-400 font-bold mb-1 flex items-center gap-2">
                            <Users size={16} /> Retention
                        </div>
                        <p className="text-xs text-slate-400">
                            Time users spend on the app. The more they scroll, the higher this goes.
                        </p>
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <div className="text-blue-400 font-bold mb-1 flex items-center gap-2">
                            <Shield size={16} /> Ethics
                        </div>
                        <p className="text-xs text-slate-400">
                            How fair your app is. If this drops too low, users might get hurt.
                        </p>
                    </div>
                </div>
            )
        },
        {
            title: "Your Toolkit",
            icon: <Zap size={64} className="text-yellow-400" />,
            content: (
                <div className="space-y-4 w-full">
                    <div className="bg-slate-800/50 p-3 rounded-lg flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-900 rounded flex items-center justify-center text-purple-200 font-bold text-xs">CAP</div>
                        <div>
                            <span className="block font-bold text-purple-200">Data Capture</span>
                            <span className="text-xs text-slate-400">Quizzes and filters to learn about the user.</span>
                        </div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg flex items-center gap-4">
                        <div className="w-10 h-10 bg-orange-900 rounded flex items-center justify-center text-orange-200 font-bold text-xs">HK</div>
                        <div>
                            <span className="block font-bold text-orange-200">Engagement Hooks</span>
                            <span className="text-xs text-slate-400">Infinite scrolls and notifications to keep them stuck.</span>
                        </div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg flex items-center gap-4">
                        <div className="w-10 h-10 bg-green-900 rounded flex items-center justify-center text-green-200 font-bold text-xs">$$$</div>
                        <div>
                            <span className="block font-bold text-green-200">Monetization</span>
                            <span className="text-xs text-slate-400">Turning attention into cash (Ads).</span>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    const currentStep = steps[step];

    return (
        <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="max-w-xl w-full bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col items-center">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

                <div className="mb-6 p-6 bg-slate-800/50 rounded-full animate-pulse-slow">
                    {currentStep.icon}
                </div>

                <h2 className="text-3xl font-black text-white mb-6 text-center">{currentStep.title}</h2>

                <div className="mb-10 w-full">
                    {currentStep.content}
                </div>

                <div className="flex items-center gap-2 w-full">
                    <div className="flex gap-2 mr-auto">
                        {steps.map((_, i) => (
                            <div key={i} className={`h-2 w-2 rounded-full transition-colors ${i === step ? 'bg-white' : 'bg-slate-700'}`}></div>
                        ))}
                    </div>

                    <button
                        onClick={() => {
                            if (step < steps.length - 1) {
                                setStep(s => s + 1);
                            } else {
                                onComplete();
                            }
                        }}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all hover:scale-105"
                    >
                        {step < steps.length - 1 ? 'Next' : 'Start Building'} <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};
