import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, User, Users, AlertTriangle, ArrowRight } from 'lucide-react';
import { useSession } from '../../context/SessionContext';

const Intro: React.FC = () => {
    const navigate = useNavigate();
    const { startSession } = useSession();
    const [step, setStep] = useState(0);

    const nextStep = () => setStep(s => s + 1);

    const handleEnterTrap = () => {
        startSession();
        navigate('/activity/1');
    };

    return (
        <div className="h-full bg-slate-900 text-white flex flex-col items-center justify-start pt-20 md:pt-32 p-6 relative overflow-hidden">

            {/* BACKGROUND DECO */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px] animate-pulse delay-700"></div>
            </div>

            <div className="max-w-xl w-full relative z-10">

                {/* STEP 0: TITLE */}
                {step === 0 && (
                    <div className="text-center animate-fade-in space-y-8">
                        <div className="inline-block bg-slate-800 p-4 rounded-full mb-4 shadow-xl border border-slate-700">
                            <AlertTriangle size={48} className="text-orange-500" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                            The Trap
                        </h1>
                        <p className="text-xl text-slate-300 font-medium max-w-md mx-auto leading-relaxed">
                            How one click can change your digital destiny forever.
                        </p>
                        <button
                            onClick={nextStep}
                            className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto"
                        >
                            Start Narrative <ArrowRight />
                        </button>
                    </div>
                )}

                {/* STEP 1: MEET JAMIE */}
                {step === 1 && (
                    <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-slate-700 animate-slide-up shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-lg">
                                <User size={32} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">Meet Jamie.</h2>
                                <p className="text-slate-400">Age 11 • Loves Science, Art, & Soccer.</p>
                            </div>
                        </div>
                        <div className="space-y-4 text-lg text-slate-300 mb-8">
                            <p>
                                Jamie uses the internet to learn how things work, watch game highlights, and explore space.
                            </p>
                            <p>
                                Jamie's profile is <span className="text-green-400 font-bold">clean, curious, and balanced.</span>
                            </p>
                        </div>
                        <button
                            onClick={nextStep}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                        >
                            But then, something happened... <ArrowRight size={20} />
                        </button>
                    </div>
                )}

                {/* STEP 2: THE INCIDENT */}
                {step === 2 && (
                    <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-red-500/30 animate-shake shadow-2xl relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-500 blur-[80px] opacity-20"></div>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-lg relative">
                                <Users size={32} className="text-white" />
                                <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-slate-900 text-xs font-bold px-2 py-1 rounded-full border border-slate-900">
                                    SIBLING
                                </div>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">The "Incident"</h2>
                                <p className="text-red-400 font-bold">15 Seconds of Chaos</p>
                            </div>
                        </div>

                        <div className="space-y-4 text-lg text-slate-300 mb-8 bg-slate-900/50 p-4 rounded-xl border-l-4 border-red-500">
                            <p>
                                Jamie left the tablet unlocked for just a moment.
                            </p>
                            <p>
                                A younger sibling clicked <span className="text-white font-black mx-1 bg-red-600 px-1 rounded">ONE</span> goofy prank video.
                            </p>
                            <p className="text-sm italic text-slate-400">
                                In the time it took to grab a snack, Jamie's digital destiny was triggered.
                            </p>
                        </div>

                        <button
                            onClick={nextStep}
                            className="w-full bg-red-600 hover:bg-red-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
                        >
                            Trigger the Pipeline <ArrowRight size={20} />
                        </button>
                    </div>
                )}

                {/* STEP 3: YOUR ROLE */}
                {step === 3 && (
                    <div className="bg-slate-800/80 backdrop-blur-md p-8 rounded-3xl border border-orange-500/50 animate-scale-up shadow-2xl text-center">
                        <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">Your Role</h2>

                        <div className="bg-orange-500/10 p-6 rounded-2xl border border-orange-500/20 mb-8">
                            <Play size={48} className="text-orange-500 mx-auto mb-4" />
                            <p className="text-xl text-slate-200 leading-relaxed font-medium">
                                You will play <span className="text-orange-400">The Victim</span>.
                            </p>
                            <div className="h-px bg-slate-700 my-4"></div>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                Witness how that single click spirals through the <span className="font-bold underline">5-Step Pipeline</span>:
                                <br />
                                <span className="text-xs uppercase tracking-widest text-slate-500 mt-2 block">
                                    Collect • Crunch • Predict • Freeze • Serve
                                </span>
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleEnterTrap}
                                className="w-full bg-white text-slate-900 py-4 rounded-xl font-black text-lg hover:scale-105 hover:bg-orange-50 transition-all shadow-xl flex items-center justify-center gap-2"
                            >
                                ENTER THE TRAP <Play size={20} fill="currentColor" />
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Intro;
