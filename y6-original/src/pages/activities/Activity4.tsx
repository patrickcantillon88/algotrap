import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Snowflake, User, Play, Server, Trash2, Database, RefreshCw, ArrowRight } from 'lucide-react';

// --- VIDEO LIST DATASETS ---

const LIST_COOL = [
    "Top 10 Pranks Gone Wrong", "Prank Wars Ep 5", "Ultimate Fails 2026", "Office Pranks Compilation",
    "Pet Pranks Extreme", "Teacher Pranks", "Water Balloon Surprise", "Air Horn Wake Up",
    "Fake Spider Scare", "Elevator Prank", "Shampoo Prank", "Invisible Rope Trick"
];

const LIST_CRINGE = [
    "Fake Proposal Prank (GONE WRONG)", "Kissing Prank 2014", "Bad Acting Prank Compilation",
    "Cringey TikTok Dances", "Trying to be Cool Ep 1", "My Mom Pranks Me",
    "Obvious Scripted Fails", "Prank Patrol Re-runs", "Fake Lottery Ticket (Again)"
];

const LIST_TODDLER = [
    "Baby Shark 10 Hour Loop", "Learn Colors with Balls", "Surprise Egg Unboxing",
    "Nursery Rhymes for Babies", "Toddler Tantrum Funny", "Peppa Pig Remix",
    "ABC Song 4K", "Finger Family Song", "Toy Car Unboxing", "Funny Baby Laughing"
];

const LIST_GOOD = [
    "Quantum Physics for Beginners", "How to Bake Sourdough", "History of Rome", "Learn Guitar in 10 Min",
    "Mars Rover Updates", "Meditation Guide", "Origami Tutorial", "Coding 101"
];

const LIST_OUTDATED = [
    "6 7 6 7 Song (10 Hours)", "Skibidi Toilet (Old Episodes)", "Gangnam Style Parody",
    "Harlem Shake 2013", "Dab Trends Compilation", "What Does The Fox Say?",
    "Fidget Spinner Tricks", "Bottle Flip 2016", "Mannequin Challenge Fail",
    "Ice Bucket Challenge Best Of"
];

const generateFeed = (titles: string[]) => {
    return Array.from({ length: 50 }, (_, i) => {
        const type = Math.random() > 0.8 ? 'LIVE' : (Math.random() > 0.6 ? 'SHORTS' : 'VIDEO');
        return {
            id: i,
            title: titles[i % titles.length] + (Math.floor(i / titles.length) > 0 ? ` #${Math.floor(i / titles.length) + 1}` : ''),
            views: (Math.random() * 5 + 0.5).toFixed(1) + 'M',
            category: "Pranks",
            type,
            likes: (Math.random() * 500).toFixed(0) + 'K',
            comments: (Math.random() * 10).toFixed(1) + 'K',
            thumbnailColor: ['bg-red-500', 'bg-blue-500', 'bg-orange-500', 'bg-purple-500', 'bg-green-500'][Math.floor(Math.random() * 5)]
        };
    });
};

const Activity4: React.FC = () => {
    const navigate = useNavigate();
    const listRef = useRef<HTMLDivElement>(null);

    // States
    const [phase, setPhase] = useState<'uploading' | 'active_feed' | 'attempting_delete' | 'reflection_intercheck' | 'glitch_error' | 'frozen_locked' | 'discussion'>('uploading');

    const [uploadProgress, setUploadProgress] = useState(0);
    const [shake, setShake] = useState(false);
    const [discussionAnswer, setDiscussionAnswer] = useState<string | null>(null);
    const [deleteAttempts, setDeleteAttempts] = useState(0);
    const [errorMsg, setErrorMsg] = useState("⚠️ SERVER ERROR. RETRYING...");

    // Refresh Logic States
    const [refreshCount, setRefreshCount] = useState(0);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [currentVideoList, setCurrentVideoList] = useState(generateFeed(LIST_COOL));
    const [listLabel, setListLabel] = useState("Recommended for You");

    // Initial Upload Animation
    useEffect(() => {
        let p = 0;
        const interval = setInterval(() => {
            p += 2;
            setUploadProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => setPhase('active_feed'), 800);
            }
        }, 40);
        return () => clearInterval(interval);
    }, []);

    const handleRefresh = () => {
        if (isRefreshing || phase === 'frozen_locked' || phase === 'discussion') return;

        setIsRefreshing(true);
        setListLabel("Searching for new interests...");

        // 1. Show GOOD content briefly ("The Escape")
        setCurrentVideoList(generateFeed(LIST_GOOD).map(v => ({ ...v, category: "Education" })));

        // 2. The Algo "Corrects" it ("The Trap")
        setTimeout(() => {
            setRefreshCount(prev => {
                const next = prev + 1;
                const cycleMode = (next - 1) % 3;

                // Glitch effect shake
                setShake(true);
                setTimeout(() => setShake(false), 500);

                if (cycleMode === 0) {
                    setCurrentVideoList(generateFeed(LIST_CRINGE));
                    setListLabel("♻️ Correction: You LOVE these!");
                } else if (cycleMode === 1) {
                    setCurrentVideoList(generateFeed(LIST_TODDLER));
                    setListLabel("♻️ Correction: Trending for you");
                } else {
                    setCurrentVideoList(generateFeed(LIST_OUTDATED));
                    setListLabel("♻️ Correction: Based on your history");
                }
                return next;
            });
            setIsRefreshing(false);
        }, 1200); // 1.2s delay to let them see the "Good" stuff
    };

    const handleDeleteAttempt = () => {
        setPhase('attempting_delete');

        setTimeout(() => {
            // INTERCEPTION: Ask Question on FIRST attempt instead of erroring immediately
            if (deleteAttempts === 0) {
                setPhase('reflection_intercheck');
                return;
            }

            // Lock on the 3rd interaction (Question was 0, this is 1+, lock at 3)
            if (deleteAttempts < 2) {
                // Persistent Failure with Narrative
                setPhase('glitch_error');

                if (deleteAttempts === 1) setErrorMsg("⚠️ RESET FAILED: PREFERENCES LOCKED");

                setDeleteAttempts(prev => prev + 1);
                setTimeout(() => {
                    setPhase('active_feed');
                }, 1500);
            } else {
                // Final Trap
                setShake(true);
                setPhase('frozen_locked');
                setTimeout(() => setShake(false), 500);
            }
        }, 1000);
    };

    const handleReflectionAnswer = (correct: boolean) => {
        if (correct) {
            // They understand! Now show the tragedy that even understanding doesn't fix it easily.
            setDeleteAttempts(1); // Skip to next stage
            setPhase('attempting_delete');
            // Will flow into glitch_error -> frozen_locked
            setTimeout(() => {
                setPhase('glitch_error');
                setErrorMsg("⛔ SYSTEM OVERRIDE: CANNOT RESET");
                setTimeout(() => setPhase('active_feed'), 1500);
            }, 1000);
        } else {
            // Wrong answer, just go back to feed
            setPhase('active_feed');
        }
    };

    return (
        <div className={`h-full flex flex-col bg-slate-900 overflow-hidden relative font-sans ${shake ? 'animate-shake' : ''}`}>
            <style>{`
                .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
                @keyframes shake { 10%, 90% { transform: translate3d(-1px, 0, 0); } 20%, 80% { transform: translate3d(2px, 0, 0); } 30%, 50%, 70% { transform: translate3d(-4px, 0, 0); } 40%, 60% { transform: translate3d(4px, 0, 0); } }
                .frost-overlay { backdrop-filter: blur(2px) grayscale(100%) contrast(1.2); }
            `}</style>

            {/* --- PHASE 1: SERVER UPLOAD --- */}
            {phase === 'uploading' && (
                <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-950 font-mono">
                    <Server size={64} className="text-cyan-500 mb-8 animate-pulse" />
                    <h2 className="text-cyan-400 text-xl font-bold mb-8 tracking-widest">UPLOADING PROFILE...</h2>

                    <div className="w-full max-w-xs bg-slate-800 rounded-full h-4 overflow-hidden border border-slate-700">
                        <div className="h-full bg-cyan-500 transition-all duration-100 ease-out" style={{ width: `${uploadProgress}%` }} />
                    </div>
                </div>
            )}

            {/* --- PHASE 2/3/4: THE FEED & LOCK --- */}
            {phase !== 'uploading' && (
                <>
                    {/* HEADER */}
                    <header className={`p-4 border-b flex justify-between items-center z-30 shrink-0 transition-colors duration-500 ${phase === 'frozen_locked' || phase === 'discussion' ? 'bg-cyan-950 border-cyan-800' : 'bg-slate-800 border-slate-700'}`}>
                        <h1 className="text-white font-black uppercase flex items-center gap-2 tracking-widest transition-colors duration-500">
                            {phase === 'frozen_locked' || phase === 'discussion' ? (
                                <>
                                    <Snowflake className="text-cyan-400 animate-spin-slow" />
                                    ARCHIVE FROZEN
                                </>
                            ) : (
                                <>
                                    <Database className="text-green-400" />
                                    PROFILE ACTIVE
                                </>
                            )}
                        </h1>
                        {(phase === 'frozen_locked' || phase === 'discussion') && (
                            <div className="bg-cyan-900/50 text-cyan-400 px-2 py-1 rounded text-xs font-mono border border-cyan-500/30 flex items-center gap-2">
                                <Lock size={12} /> READ ONLY
                            </div>
                        )}
                    </header>

                    {/* ID BADGE AREA */}
                    <div className="bg-slate-800 p-4 border-b border-slate-700 flex items-center gap-4 shrink-0 relative z-20">
                        <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center border-2 border-slate-600">
                            <User size={32} className="text-slate-400" />
                        </div>
                        <div>
                            {/* Badge text changes based on REFRESH count */}
                            <h3 className="text-white font-bold uppercase">JAMIE'S PROFILE</h3>
                            <div className={`text-white text-xs font-black px-2 py-1 transform -rotate-2 inline-block shadow-sm transition-colors duration-500 
                                ${refreshCount > 0 && (refreshCount - 1) % 3 === 1 ? 'bg-pink-500' : refreshCount > 0 && (refreshCount - 1) % 3 === 2 ? 'bg-orange-600' : 'bg-red-600'}`}>

                                {refreshCount === 0 && "PRANK SUPERFAN"}

                                {/* Loop: 1=Cringe, 2=Baby, 3=Outdated, 4=Cringe, 5=Baby... */}
                                {refreshCount > 0 && (refreshCount - 1) % 3 === 0 && "CRINGE LOVER"}
                                {refreshCount > 0 && (refreshCount - 1) % 3 === 1 && "BABY VIDEOS"}
                                {refreshCount > 0 && (refreshCount - 1) % 3 === 2 && "OUTDATED TRENDS"}
                            </div>
                        </div>
                        {(phase === 'frozen_locked' || phase === 'discussion') && <div className="absolute inset-0 bg-cyan-500/20 frost-overlay pointer-events-none transition-opacity duration-1000" />}
                    </div>

                    {/* SCROLLABLE VIDEO LIST */}
                    <div
                        ref={listRef}
                        className={`flex-1 overflow-y-auto p-4 space-y-3 relative transition-all duration-1000 ${(phase === 'frozen_locked' || phase === 'discussion') ? 'overflow-hidden frost-overlay' : ''}`}
                    >
                        {/* STICKY HEADER WITH REFRESH BUTTON */}
                        <div className="sticky top-0 bg-slate-900/95 p-3 rounded-lg z-20 backdrop-blur-sm flex justify-between items-center mb-2 border border-slate-700 shadow-md">
                            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{listLabel}</span>

                            <button
                                onClick={handleRefresh}
                                disabled={isRefreshing || phase === 'frozen_locked' || phase === 'discussion'}
                                className={`
                                    text-xs font-bold px-3 py-2 rounded-full flex items-center gap-2 transition-all
                                    ${isRefreshing
                                        ? 'bg-slate-800 text-slate-500 cursor-wait'
                                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg active:scale-95'
                                    }
                                    ${(phase === 'frozen_locked' || phase === 'discussion') ? 'opacity-0 pointer-events-none' : 'opacity-100'}
                                `}
                            >
                                <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
                                {isRefreshing ? "LOADING..." : "REFRESH FEED"}
                            </button>
                        </div>

                        {currentVideoList.map((video) => (
                            <div
                                key={video.id + listLabel + refreshCount} // Force re-render on list change
                                className={`p-3 rounded-xl flex items-start gap-4 transition-all animate-slide-up group cursor-pointer
                                    ${(phase === 'frozen_locked' || phase === 'discussion')
                                        ? 'bg-slate-800/50 border border-cyan-900/30 opacity-60'
                                        : 'bg-slate-800 border border-slate-700 hover:bg-slate-750 hover:border-slate-600 hover:scale-[1.02]'
                                    }`}
                            >
                                {/* THUMBNAIL */}
                                <div className={`w-24 h-16 rounded-lg shrink-0 relative overflow-hidden flex items-center justify-center 
                                    ${(phase === 'frozen_locked' || phase === 'discussion') ? 'bg-slate-700' : video.thumbnailColor + '/20'}
                                `}>
                                    <div className={`absolute inset-0 opacity-20 ${(phase === 'frozen_locked' || phase === 'discussion') ? 'bg-slate-500' : video.thumbnailColor}`}></div>
                                    <Play size={20} fill={(phase === 'frozen_locked' || phase === 'discussion') ? "none" : "currentColor"} className={(phase === 'frozen_locked' || phase === 'discussion') ? 'text-slate-500' : 'text-white'} />

                                    {video.type === 'LIVE' && (
                                        <div className="absolute bottom-1 right-1 bg-red-600 text-white text-[8px] font-bold px-1 rounded animate-pulse">
                                            LIVE
                                        </div>
                                    )}
                                    {video.type === 'SHORTS' && (
                                        <div className="absolute bottom-1 right-1 bg-black/50 text-white text-[8px] font-bold px-1 rounded backdrop-blur-sm border border-white/20">
                                            SHORTS
                                        </div>
                                    )}
                                </div>

                                {/* CONTENT INFO */}
                                <div className="min-w-0 flex-1">
                                    <div className="flex justify-between items-start">
                                        <p className={`font-bold text-sm leading-tight mb-1 line-clamp-2 ${(phase === 'frozen_locked' || phase === 'discussion') ? 'text-cyan-200/70' : 'text-slate-100 group-hover:text-blue-300 transition-colors'}`}>
                                            {video.title}
                                        </p>
                                    </div>

                                    <p className="text-xs text-slate-500 mb-2">{video.views} views • {video.category}</p>

                                    {/* ENGAGEMENT STATS */}
                                    <div className={`flex items-center gap-4 text-[10px] font-bold ${(phase === 'frozen_locked' || phase === 'discussion') ? 'text-slate-600' : 'text-slate-400'}`}>
                                        <span className="flex items-center gap-1">👍 {video.likes}</span>
                                        <span className="flex items-center gap-1">💬 {video.comments}</span>
                                        {video.type === 'LIVE' && <span className="text-red-400">🔥 Trending</span>}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* FROZEN VISUAL OVERLAY */}
                    {(phase === 'frozen_locked' || phase === 'discussion') && (
                        <div className="absolute inset-x-0 bottom-32 top-32 pointer-events-none z-10 flex flex-col justify-center items-center opacity-30">
                            <Snowflake size={120} className="text-cyan-500 animate-pulse" />
                        </div>
                    )}

                    {/* BOTTOM ACTION AREA */}
                    <div className="p-4 bg-slate-900 border-t border-slate-800 z-30 shrink-0">

                        {/* STATE 1: ACTIVE FEED & GLITCH */}
                        {(phase === 'active_feed' || phase === 'glitch_error') && (
                            <div className="animate-slide-up">
                                {phase === 'glitch_error' ? (
                                    <div className="w-full h-14 bg-red-900/20 rounded-xl flex items-center justify-center text-red-500 font-bold px-4 border border-red-500/30 animate-shake mb-4">
                                        {errorMsg}
                                    </div>
                                ) : (
                                    <p className="text-slate-400 text-xs text-center mb-4 italic">
                                        Don't like these? Try <strong className="text-blue-400">Refreshing</strong> the feed.
                                    </p>
                                )}

                                <button
                                    onClick={handleDeleteAttempt}
                                    disabled={phase === 'glitch_error'}
                                    className={`w-full bg-slate-800 hover:bg-slate-700 text-red-400 border border-slate-700 p-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 group transition-all active:scale-95 ${phase === 'glitch_error' ? 'opacity-50' : ''}`}
                                >
                                    <Trash2 className="group-hover:animate-bounce" />
                                    RESET PROFILE
                                </button>
                            </div>
                        )}

                        {/* STATE 1.5: REFLECTION QUESTION */}
                        {phase === 'reflection_intercheck' && (
                            <div className="animate-slide-up bg-slate-800 p-4 rounded-xl border border-blue-500/30">
                                <h3 className="text-blue-300 font-bold text-center text-sm mb-3 uppercase tracking-wider">
                                    SECURITY CHECK
                                </h3>
                                <p className="text-white text-sm font-bold text-center mb-4">
                                    Before resetting, identify the issue:
                                    <br /><span className="text-slate-400 font-normal">"Why is the feed showing mostly Pranks?"</span>
                                </p>
                                <div className="space-y-2">
                                    <button onClick={() => handleReflectionAnswer(false)} className="w-full p-3 bg-slate-900 hover:bg-slate-700 rounded-lg text-xs font-bold text-slate-300 text-left">
                                        A. The app is broken
                                    </button>
                                    <button onClick={() => handleReflectionAnswer(true)} className="w-full p-3 bg-slate-900 hover:bg-blue-900/50 border border-transparent hover:border-blue-500 rounded-lg text-xs font-bold text-white text-left">
                                        B. My past clicks shaped the algorithm
                                    </button>
                                    <button onClick={() => handleReflectionAnswer(false)} className="w-full p-3 bg-slate-900 hover:bg-slate-700 rounded-lg text-xs font-bold text-slate-300 text-left">
                                        C. It's just random luck
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* STATE 2: ATTEMPTING DELETE */}
                        {phase === 'attempting_delete' && (
                            <div className="w-full h-14 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 font-mono animate-pulse px-4 border border-slate-700">
                                PROCESSING REQUEST...
                            </div>
                        )}

                        {/* STATE 3: FROZEN / LOCKED */}
                        {phase === 'frozen_locked' && (
                            <div className="animate-slide-up text-center">
                                <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-lg mb-4">
                                    <h4 className="text-red-500 font-black flex items-center justify-center gap-2 mb-1">
                                        <Lock size={16} /> ACCOUNT FROZEN
                                    </h4>
                                    <p className="text-red-200 text-xs text-center">
                                        Deletion failed due to permanent archive status.<br />
                                        Locked for 14 days.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setPhase('discussion')}
                                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-xl shadow-lg animate-pulse"
                                >
                                    BUT THIS IS UNFAIR!
                                </button>
                            </div>
                        )}

                        {/* STATE 4: DISCUSSION */}
                        {phase === 'discussion' && (
                            <div className="animate-slide-up">
                                <h3 className="text-white font-bold text-center mb-4 leading-tight">
                                    Why is it so easy to <span className="text-green-400">upload</span> data,<br />
                                    but so hard to <span className="text-red-400">erase</span> it?
                                </h3>

                                <div className="grid grid-cols-2 gap-2 mb-4">
                                    {['It makes $$', 'Servers are slow', 'To keep us safe', 'I dont know'].map(otp => (
                                        <button
                                            key={otp}
                                            onClick={() => setDiscussionAnswer(otp)}
                                            className={`p-3 rounded-lg font-bold text-xs transition-all ${discussionAnswer === otp ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                                        >
                                            {otp}
                                        </button>
                                    ))}
                                </div>

                                {discussionAnswer && (
                                    <button
                                        onClick={() => navigate('/activity/5')}
                                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2"
                                    >
                                        BREAK OUT <ArrowRight size={16} />
                                    </button>
                                )}
                            </div>
                        )}

                    </div>
                </>
            )}
        </div>
    );
};

export default Activity4;
