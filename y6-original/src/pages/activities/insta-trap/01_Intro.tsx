
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Users, Shield, ArrowRight } from 'lucide-react';
import { InstaTrapLayout } from './layout';

export const IntroMission = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);

    return (
        <InstaTrapLayout title="The Architect" subtitle="Redesign the System" currentStation={7}>
            <div className="flex flex-col items-center justify-center min-h-full p-8 text-center max-w-4xl mx-auto animate-fade-in-up">

                {step === 0 && (
                    <div className="space-y-8">
                        <div className="w-32 h-32 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/30 rotate-3 hover:rotate-6 transition-transform">
                            <Shield size={64} className="text-white" />
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                            Role: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Architect</span>
                        </h1>

                        <div className="bg-slate-800/60 border border-slate-700 p-6 rounded-2xl max-w-2xl mx-auto space-y-4">
                            <p className="text-lg text-slate-300 leading-relaxed">
                                <strong className="text-white">Remember Jamie?</strong> Their sibling clicked ONE prank video, and now the algorithm thinks Jamie only likes pranks.
                            </p>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                You've seen how the algorithm collects data, hooks users, and shows ads.
                                <strong className="text-cyan-400"> Now it's YOUR turn to fix it.</strong>
                            </p>
                            <div className="bg-blue-900/30 border border-blue-500/30 p-4 rounded-xl">
                                <p className="text-blue-200 font-medium">
                                    🎯 <strong>Your Mission:</strong> Redesign the algorithm so accidents like Jamie's don't ruin someone's whole feed.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setStep(1)}
                            className="group bg-blue-600 text-white px-8 py-4 rounded-full font-black text-xl hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                        >
                            I understand. Let's fix it! <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}

                {step === 1 && (
                    <div className="space-y-12 w-full animate-fade-in">
                        <div className="text-center space-y-4">
                            <h2 className="text-4xl font-black text-white">The Tricky Balance</h2>
                            <p className="text-slate-300 text-lg max-w-xl mx-auto">
                                App companies want <strong className="text-green-400">money</strong> and <strong className="text-orange-400">screen time</strong>.
                                But we want to help <strong className="text-blue-400">Jamie</strong>. Can we do all three?
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* MONEY */}
                            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors group">
                                <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <TrendingUp size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">💰 Money</h3>
                                <p className="text-slate-400 leading-snug">
                                    Apps need to earn money to stay running. <br />
                                    <span className="text-green-400 text-sm">They do this by showing you adverts.</span>
                                </p>
                            </div>

                            {/* SCREEN TIME */}
                            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors group">
                                <div className="w-16 h-16 bg-orange-500/20 text-orange-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Users size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">⏱️ Screen Time</h3>
                                <p className="text-slate-400 leading-snug">
                                    Apps want you to stay as long as possible. <br />
                                    <span className="text-orange-400 text-sm">More time = more adverts = more money.</span>
                                </p>
                            </div>

                            {/* FAIRNESS */}
                            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors group">
                                <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Shield size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">⚖️ Fairness</h3>
                                <p className="text-slate-400 leading-snug">
                                    What about the user? What about Jamie? <br />
                                    <span className="text-blue-400 text-sm">Can we fix the accidental prank problem?</span>
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/activity/pipeline')}
                            className="bg-indigo-600 text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-500/20 animate-bounce"
                        >
                            Let's see how the algorithm works →
                        </button>
                    </div>
                )}

            </div>
        </InstaTrapLayout>
    );
};
