
import React, { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';

export interface IntroSlide {
    title: string;
    subtitle?: string;
    description: React.ReactNode;
    icon?: React.ReactNode;
    color?: string; // Taiwind color class for accents (e.g. "text-blue-500", "bg-blue-500")
    buttonText?: string;
}

interface IntroSequenceProps {
    slides: IntroSlide[];
    onComplete: () => void;
    title?: string;
    color?: string; // Base color tailored for the bg gradient (e.g. "blue", "red")
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ slides, onComplete, title }) => {
    const [step, setStep] = useState(0);

    const currentSlide = slides[step];
    const isLast = step === slides.length - 1;

    const handleNext = () => {
        if (isLast) {
            onComplete();
        } else {
            setStep(prev => prev + 1);
        }
    };

    return (
        <div className="absolute inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8 overflow-hidden">

            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className={`absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-[150px] animate-pulse`} />
                <div className={`absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-[150px] animate-pulse delay-1000`} />
            </div>

            <div className="max-w-4xl w-full relative z-10">
                {/* Header (Optional) */}
                {title && (
                    <div className="text-center mb-8 animate-fade-in">
                        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">{title}</h2>
                        <div className="flex justify-center gap-2 mt-2">
                            {slides.map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1 rounded-full transition-all duration-500 ${i <= step ? 'w-8 bg-white' : 'w-2 bg-slate-700'}`}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Card Container */}
                <div key={step} className="bg-slate-900 border border-slate-700 rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-in-up relative overflow-hidden">

                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                    <div className="flex flex-col items-center text-center space-y-6">

                        {/* Icon */}
                        {currentSlide.icon && (
                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shadow-xl mb-2 bg-slate-800 border border-slate-700`}>
                                {currentSlide.icon}
                            </div>
                        )}

                        {/* Text */}
                        <div className="space-y-2">
                            {currentSlide.subtitle && (
                                <h3 className={`text-sm font-bold uppercase tracking-widest ${currentSlide.color || 'text-slate-400'}`}>
                                    {currentSlide.subtitle}
                                </h3>
                            )}
                            <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">
                                {currentSlide.title}
                            </h1>
                        </div>

                        <div className="text-lg text-slate-300 leading-relaxed w-full">
                            {currentSlide.description}
                        </div>

                        {/* Button */}
                        <button
                            onClick={handleNext}
                            className={`
                                w-full py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-lg mt-4
                                ${isLast
                                    ? 'bg-white text-slate-900 hover:bg-slate-100'
                                    : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'}
                            `}
                        >
                            {currentSlide.buttonText || (isLast ? "Begin Activity" : "Next")}
                            {isLast ? <Play size={20} fill="currentColor" /> : <ArrowRight size={20} />}
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
};
