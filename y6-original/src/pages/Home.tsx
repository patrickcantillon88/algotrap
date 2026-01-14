import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Play, ScanFace, Eye, Gamepad2, ArrowLeft } from 'lucide-react';

const Card: React.FC<{ title: string; subtitle: string; color: string; icon: React.ReactNode; onClick: () => void }> = ({ title, subtitle, color, icon, onClick }) => (
    <button onClick={onClick} className={`w-full p-6 rounded-2xl ${color} text-white shadow-md border-b-4 border-black/20 transform transition hover:-translate-y-1 active:scale-95 flex items-center justify-between group text-left`}>
        <div>
            <h3 className="text-2xl font-bold mb-1">{title}</h3>
            <p className="opacity-95 text-sm font-medium">{subtitle}</p>
        </div>
        <div className="p-3 bg-white/30 rounded-full group-hover:bg-white/40 transition-colors shadow-inner">
            {icon}
        </div>
    </button>
);

import { UserJourneyModal } from '../components/UserJourneyModal';

const Home: React.FC = () => {
    const navigate = useNavigate();
    const [showTeacherMode, setShowTeacherMode] = useState(false);
    const [showWalkthrough, setShowWalkthrough] = useState(false);

    return (
        <div className="p-8 h-full overflow-y-auto space-y-8 relative">
            {showWalkthrough && <UserJourneyModal onClose={() => setShowWalkthrough(false)} />}

            {/* Navigation Header */}
            <div className="flex justify-between items-center mb-6">
                <button
                    onClick={() => window.location.href = '/'}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-white border-2 border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900 transition-all shadow-sm"
                >
                    <ArrowLeft size={14} />
                    Teacher Hub
                </button>

                <button
                    onClick={() => navigate('/teacher/deck')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-indigo-600 text-white border-b-4 border-indigo-800 hover:bg-indigo-500 hover:-translate-y-0.5 transition-all shadow-lg shadow-indigo-200"
                >
                    📊 Teacher Deck
                </button>
            </div>

            <header className="mb-8">
                <h1 className="text-3xl font-black text-slate-900">Digital Literacy</h1>
                <p className="text-slate-500 text-lg">Select a Station to begin.</p>
            </header>


            <section className="space-y-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Start the Journey</h2>
                <Card
                    title="Enter the Trap"
                    subtitle="Launch the main narrative"
                    color="bg-orange-500"
                    icon={<Play size={24} />}
                    onClick={() => navigate('/intro')}
                />
            </section>

            <section className="space-y-4">
                <Card
                    title="Algorithm Builder"
                    subtitle="Design your own system"
                    color="bg-slate-800"
                    icon={<Layers size={24} />}
                    onClick={() => navigate('/activity/7')}
                />
            </section>

            <section className="space-y-4">
                <div className="grid gap-4">
                    <Card
                        title="The Profiler"
                        subtitle="Assumption Machine"
                        color="bg-indigo-600"
                        icon={<ScanFace size={24} />}
                        onClick={() => navigate('/station-1')}
                    />
                    <Card
                        title="The Spy"
                        subtitle="FocusFlow Attention Tracker"
                        color="bg-cyan-600"
                        icon={<Eye size={24} />}
                        onClick={() => navigate('/station-2')}
                    />
                    <Card
                        title="The Trojan Horse"
                        subtitle="Reflex Challenge Game"
                        color="bg-rose-600"
                        icon={<Gamepad2 size={24} />}
                        onClick={() => navigate('/station-3')}
                    />
                </div>
            </section>

            {showTeacherMode && (
                <section className="space-y-4 pt-4 border-t-2 border-slate-100 animate-fade-in">
                    <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Jump to Activity (Teacher Mode)</h2>
                    <div className="grid grid-cols-2 gap-3">

                        {/* Phase 1: Pipeline Journey */}
                        <div className="col-span-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">📊 Pipeline Phase (Activities 1-6)</div>

                        <button onClick={() => navigate('/activity/1')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-orange-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">1. Collect (Eng)</div>
                        </button>
                        <button onClick={() => navigate('/activity/2')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-blue-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">2. Crunch</div>
                        </button>
                        <button onClick={() => navigate('/activity/3')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-purple-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">3. Predict</div>
                        </button>
                        <button onClick={() => navigate('/activity/4')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-cyan-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">4. Store</div>
                        </button>
                        <button onClick={() => navigate('/activity/5')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-green-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">5. Serve</div>
                        </button>
                        <button onClick={() => navigate('/activity/6')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-red-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">6. Correct</div>
                        </button>

                        {/* Phase 2: Architect */}
                        <div className="col-span-2 h-px bg-slate-200 my-2"></div>
                        <div className="col-span-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">🔧 Architect Phase (Activities 7-12)</div>

                        <button onClick={() => navigate('/activity/7')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-indigo-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">7. Architect (Intro)</div>
                        </button>
                        <button onClick={() => navigate('/activity/pipeline')} className="p-3 bg-slate-100 border border-slate-300 rounded-lg text-left hover:border-indigo-600 hover:shadow-md transition">
                            <div className="font-bold text-slate-900 text-sm">🗺️ Pipeline Map</div>
                        </button>

                        <button onClick={() => navigate('/activity/8')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-purple-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">8. Capture (Lab)</div>
                        </button>
                        <button onClick={() => navigate('/activity/9')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-orange-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">9. Hook (Lab)</div>
                        </button>
                        <button onClick={() => navigate('/activity/10')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-green-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">10. Monetize (Lab)</div>
                        </button>
                        <button onClick={() => navigate('/activity/11')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-blue-400 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">11. Impact (Lab)</div>
                        </button>

                        <button onClick={() => navigate('/activity/12')} className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-left hover:border-indigo-500 hover:shadow-md transition col-span-2">
                            <div className="font-bold text-indigo-900 text-sm">12. Studio (Builder)</div>
                        </button>

                        {/* Phase 3: Biometric Stations */}
                        <div className="col-span-2 h-px bg-slate-200 my-2"></div>
                        <div className="col-span-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">🔬 Biometric Phase (Stations 1-3)</div>

                        <button onClick={() => navigate('/lesson2/briefing')} className="p-3 bg-slate-100 border border-slate-300 rounded-lg text-left hover:border-slate-500 hover:shadow-md transition col-span-2">
                            <div className="font-bold text-slate-900 text-sm">📋 Lesson 2 Briefing</div>
                        </button>

                        <button onClick={() => navigate('/station-1')} className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-left hover:border-indigo-500 hover:shadow-md transition">
                            <div className="font-bold text-indigo-900 text-sm">Station 1: The Profiler</div>
                            <div className="text-[10px] text-indigo-600">Face scanning & shadow profiles</div>
                        </button>
                        <button onClick={() => navigate('/station-2')} className="p-3 bg-cyan-50 border border-cyan-200 rounded-lg text-left hover:border-cyan-500 hover:shadow-md transition">
                            <div className="font-bold text-cyan-900 text-sm">Station 2: The Spy</div>
                            <div className="text-[10px] text-cyan-600">Attention tracking</div>
                        </button>
                        <button onClick={() => navigate('/station-3')} className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-left hover:border-rose-500 hover:shadow-md transition col-span-2">
                            <div className="font-bold text-rose-900 text-sm">Station 3: The Trojan Horse</div>
                            <div className="text-[10px] text-rose-600">Data collection game</div>
                        </button>

                        {/* Misc / Summary */}
                        <div className="col-span-2 h-px bg-slate-200 my-2"></div>
                        <div className="col-span-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">📝 Wrap Up</div>

                        <button onClick={() => navigate('/activity/final-reflection')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-slate-500 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">Final Reflection</div>
                        </button>
                        <button onClick={() => navigate('/summary')} className="p-3 bg-white border border-slate-200 rounded-lg text-left hover:border-slate-500 hover:shadow-md transition">
                            <div className="font-bold text-slate-800 text-sm">Session Summary</div>
                        </button>
                    </div>
                </section>
            )}

            <div className="space-y-4">
                <button
                    onClick={() => setShowTeacherMode(!showTeacherMode)}
                    className="w-full text-center text-slate-500 text-[10px] hover:text-slate-800 py-2 transition-colors uppercase tracking-widest font-bold border border-slate-200 rounded-xl hover:bg-slate-50"
                >
                    {showTeacherMode ? 'Hide Teacher Mode' : 'Teacher Mode'}
                </button>
                <button
                    onClick={() => setShowWalkthrough(true)}
                    className="w-full text-center text-slate-500 text-[10px] hover:text-slate-800 py-2 transition-colors uppercase tracking-widest font-bold"
                >
                    Walkthrough
                </button>
            </div>
        </div>
    );
};

export default Home;
