import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Trash2, RefreshCw, CheckCircle,
    ArrowRight, Clock, History, Cookie, X, FileWarning,
    Save, FolderOpen, Heart, UserMinus
} from 'lucide-react';

const Activity6: React.FC = () => {
    const navigate = useNavigate();

    // --- STATE ---
    const [path, setPath] = useState<'CHOICE' | 'FIX' | 'FRESH'>('CHOICE');

    // Fix Path State
    const [cookiesScrubbed, setCookiesScrubbed] = useState(0);
    const [estTime, setEstTime] = useState(336); // Hours (14 days)
    const [cookies, setCookies] = useState<{ id: number, type: string }[]>([]);

    // Fresh Path State
    const [showWarning, setShowWarning] = useState(false);
    const [isDestructing, setIsDestructing] = useState(false);
    const [isFreshDone, setIsFreshDone] = useState(false);

    // --- INIT ---
    useEffect(() => {
        if (path === 'FIX') {
            generateCookies();
        }
    }, [path]);

    const generateCookies = () => {
        const types = ['Ad_Tracker_v2', 'Prank_Cookie_x9', 'Viral_Loop_ID', 'Click_History_Log'];
        setCookies(Array.from({ length: 12 }).map(() => ({
            id: Math.random(),
            type: types[Math.floor(Math.random() * types.length)]
        })));
    };

    // --- HELPERS ---

    const handleScrubCookie = (id: number) => {
        setCookies(prev => prev.filter(c => c.id !== id));
        setCookiesScrubbed(prev => prev + 1);

        // Slow progress
        if (cookiesScrubbed % 3 === 0) {
            setEstTime(prev => Math.max(0, prev - 1));
        }

        // Respawn cookies to simulate endless grind
        if (cookies.length <= 1) {
            setTimeout(generateCookies, 500);
        }
    };

    const confirmFreshStart = () => {
        setShowWarning(false);
        setIsDestructing(true);
        setTimeout(() => {
            setIsDestructing(false);
            setIsFreshDone(true);
        }, 3000);
    };

    // --- RENDERERS ---

    // The Grid of "Bad Data"
    const renderCookieGrid = () => (
        <div className="grid grid-cols-2 gap-2 w-full max-w-sm mb-4 animate-fade-in">
            {cookies.map(c => (
                <button
                    key={c.id}
                    onClick={() => handleScrubCookie(c.id)}
                    className="bg-slate-800 border border-slate-700 p-3 rounded flex items-center justify-between group hover:bg-slate-700 active:scale-95"
                >
                    <div className="flex items-center gap-2 overflow-hidden">
                        <Cookie size={16} className="text-orange-400 shrink-0" />
                        <span className="text-[10px] font-mono text-slate-400 truncate">{c.type}</span>
                    </div>
                    <X size={14} className="text-slate-500 group-hover:text-red-400" />
                </button>
            ))}
        </div>
    );

    return (
        <div className="h-full flex flex-col bg-slate-900 font-sans text-white relative overflow-hidden">

            {/* HEADER */}
            <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 z-20">
                <h1 className="font-bold text-lg text-slate-200 tracking-wider">THE LONG ROAD BACK</h1>
                <div className="flex gap-2 text-xs font-mono text-slate-500">
                    <span>STATUS:</span>
                    <span className={isFreshDone ? "text-green-400" : "text-red-400"}>
                        {isFreshDone ? "RESET COMPLETE" : "PROFILE CORRUPTED"}
                    </span>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center">

                {/* CONTEXT CARD */}
                {!isFreshDone && path === 'CHOICE' && (
                    <div className="w-full max-w-md bg-slate-800/50 border border-slate-700 rounded-2xl p-6 mb-6">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="bg-red-500/20 p-3 rounded-full">
                                <FileWarning className="text-red-400" size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Algorithm Corrupted</h2>
                                <p className="text-sm text-slate-400">
                                    The prank videos have infected Jamie's watch history.
                                    The algorithm now thinks Jamie <b>only</b> likes pranks.
                                </p>
                            </div>
                        </div>
                        <div className="bg-slate-900 p-3 rounded border border-slate-800 text-xs text-slate-400 italic">
                            "In real life, fixing this means manually deleting your Watch History item by item, or creating a totally new account."
                        </div>
                    </div>
                )}


                {/* === PATH: CHOICE === */}
                {path === 'CHOICE' && (
                    <div className="w-full max-w-md grid grid-cols-1 gap-4 animate-slide-up">

                        {/* Option 1: Clean Up */}
                        <button
                            onClick={() => setPath('FIX')}
                            className="bg-slate-800 hover:bg-slate-750 p-6 rounded-xl border-l-4 border-indigo-500 flex items-center gap-4 transition-all hover:translate-x-1 group text-left"
                        >
                            <div className="bg-indigo-900/50 p-4 rounded-full group-hover:scale-110 transition-transform">
                                <History size={24} className="text-indigo-400" />
                            </div>
                            <div>
                                <span className="font-bold text-lg block text-indigo-100">Scrub History</span>
                                <span className="text-xs text-slate-400 block mb-1">Manually delete bad data.</span>
                                <span className="text-[10px] bg-indigo-900/50 text-indigo-300 px-2 py-1 rounded inline-block font-mono">
                                    EST: 14 DAYS WORK
                                </span>
                            </div>
                        </button>

                        {/* Option 2: Nuke It */}
                        <button
                            onClick={() => {
                                setPath('FRESH');
                                setShowWarning(true);
                            }}
                            className="bg-slate-800 hover:bg-slate-750 p-6 rounded-xl border-l-4 border-red-500 flex items-center gap-4 transition-all hover:translate-x-1 group text-left"
                        >
                            <div className="bg-red-900/50 p-4 rounded-full group-hover:shake transition-transform">
                                <Trash2 size={24} className="text-red-400" />
                            </div>
                            <div>
                                <span className="font-bold text-lg block text-red-100">Delete Account</span>
                                <span className="text-xs text-slate-400 block mb-1">Instant fix. Lose everything.</span>
                                <div className="flex gap-1 mt-1">
                                    <span className="text-[10px] bg-red-900/50 text-red-300 px-2 py-1 rounded font-mono">LOSE MEMORIES</span>
                                </div>
                            </div>
                        </button>

                        <div className="mt-8 text-center">
                            <h3 className="text-slate-500 font-bold uppercase text-xs mb-2">Discuss</h3>
                            <p className="text-slate-300 text-sm italic">
                                "Is it fair that YOU have to do the work to fix what the algorithm did?"
                            </p>
                        </div>
                    </div>
                )}


                {/* === PATH: FIX IT (GRIND) === */}
                {path === 'FIX' && (
                    <div className="w-full max-w-md flex flex-col items-center animate-fade-in relative h-full">

                        <div className="w-full bg-indigo-900/20 p-4 rounded-xl border border-indigo-500/30 mb-4 flex justify-between items-center">
                            <div>
                                <p className="text-xs font-bold text-indigo-300 uppercase">Est. Time Remaining</p>
                                <p className="text-2xl font-mono font-bold text-white">{estTime} HOURS</p>
                            </div>
                            <Clock className="text-indigo-400 animate-pulse" size={32} />
                        </div>

                        <p className="text-sm font-bold text-slate-400 mb-4 text-center">
                            Click to delete corrupted data packets.
                        </p>

                        {/* The Grind Grid */}
                        {renderCookieGrid()}

                        {/* Progress */}
                        <div className="w-full max-w-sm mt-4">
                            <div className="flex justify-between text-xs text-slate-500 mb-1">
                                <span>Cleanup Progress</span>
                                <span>{(cookiesScrubbed * 0.1).toFixed(1)}%</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${cookiesScrubbed * 0.1}%` }} />
                            </div>
                        </div>

                        {/* The "Give Up" / Fast Forward Button */}
                        {cookiesScrubbed > 15 && (
                            <button
                                onClick={() => setEstTime(0)} // Simulating the skip
                                className="mt-8 text-xs text-slate-500 hover:text-white underline decoration-dashed"
                            >
                                Simulate 2 Weeks Later...
                            </button>
                        )}

                        {estTime === 0 && (
                            <div className="absolute inset-0 bg-slate-900/95 z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                                <CheckCircle size={48} className="text-green-500 mb-4" />
                                <h2 className="text-2xl font-bold text-white mb-2">CLEANUP COMPLETE</h2>
                                <p className="text-slate-400 mb-6">
                                    You spent the last 2 weeks deleting history. <br />
                                    Jamie keeps the account, but lost a lot of time.
                                </p>
                                <button onClick={() => navigate('/activity/7')} className="px-8 py-3 bg-white text-slate-900 font-bold rounded-full">
                                    Finish Activity
                                </button>
                            </div>
                        )}

                        <button onClick={() => setPath('CHOICE')} className="mt-auto mb-4 text-slate-500 text-xs flex gap-1 items-center hover:text-white">
                            <ArrowRight className="rotate-180" size={12} /> Back to Choices
                        </button>
                    </div>
                )}


                {/* === PATH: FRESH CLEAN === */}
                {/* Warning Modal */}
                {showWarning && (
                    <div className="absolute inset-0 bg-black/90 z-50 flex items-center justify-center p-6">
                        <div className="w-full max-w-sm">
                            <h3 className="text-2xl font-black text-red-500 mb-6 text-center uppercase tracking-widest">
                                Permanent Delete
                            </h3>

                            <div className="bg-slate-800 p-4 rounded-xl mb-6 border border-slate-700">
                                <p className="text-slate-400 text-xs font-bold uppercase mb-4 text-center">Items to be destroyed:</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex flex-col items-center gap-2 p-3 bg-slate-900 rounded border border-red-900/30">
                                        <Save size={24} className="text-slate-300" />
                                        <span className="text-xs font-mono text-red-300">23 Saved Vids</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 p-3 bg-slate-900 rounded border border-red-900/30">
                                        <FolderOpen size={24} className="text-slate-300" />
                                        <span className="text-xs font-mono text-red-300">4 Playlists</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 p-3 bg-slate-900 rounded border border-red-900/30">
                                        <Heart size={24} className="text-slate-300" />
                                        <span className="text-xs font-mono text-red-300">18 Subs</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 p-3 bg-slate-900 rounded border border-red-900/30">
                                        <UserMinus size={24} className="text-slate-300" />
                                        <span className="text-xs font-mono text-red-300">Profile Data</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={confirmFreshStart}
                                    className="bg-red-600/20 border-2 border-red-600 text-red-500 font-bold py-4 rounded-xl hover:bg-red-600 hover:text-white transition-all w-full flex items-center justify-center gap-2"
                                >
                                    <Trash2 size={20} /> DELETE EVERYTHING
                                </button>
                                <button
                                    onClick={() => setShowWarning(false)}
                                    className="text-slate-500 text-sm font-bold py-3 hover:text-white"
                                >
                                    Cancel (Go Back)
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Destruction Animation */}
                {isDestructing && (
                    <div className="absolute inset-0 bg-red-950 z-50 flex flex-col items-center justify-center animate-fade-in">
                        <Trash2 size={64} className="text-red-500 animate-bounce mb-8" />
                        <div className="space-y-2 text-center font-mono text-red-400 font-bold">
                            <p className="animate-ping">DELETING PLAYLISTS...</p>
                            <p className="animate-ping delay-100">ERASING HISTORY...</p>
                            <p className="animate-ping delay-200">REMOVING SAVES...</p>
                        </div>
                    </div>
                )}

                {/* Fresh Start Summary */}
                {isFreshDone && (
                    <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl border border-slate-700 animate-fade-in text-center">
                        <div className="w-20 h-20 bg-slate-700 rounded-full mx-auto mb-6 flex items-center justify-center">
                            <RefreshCw size={32} className="text-green-400" />
                        </div>
                        <h3 className="text-2xl font-black text-white mb-2">Account Reset</h3>
                        <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                            Jamie's feed is fixed. But the "Memories" folder is empty.<br />
                            It was the easy way out... but was it the right one?
                        </p>

                        <button
                            onClick={() => navigate('/activity/7')}
                            className="w-full bg-white text-slate-900 py-3 rounded-lg font-bold hover:bg-slate-200"
                        >
                            Finish Activity
                        </button>

                        <button
                            onClick={() => {
                                setIsFreshDone(false);
                                setPath('CHOICE');
                            }}
                            className="mt-4 text-xs text-slate-500 hover:text-white underline"
                        >
                            Replay Choice
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Activity6;
