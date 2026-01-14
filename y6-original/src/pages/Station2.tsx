import React, { useState, useEffect } from 'react';
import { useBiometrics } from '../hooks/useBiometrics';
import { IntroSequence } from '../components/IntroSequence';
import { Power, Eye, Target, Pause, ChevronRight, Info, AlertTriangle, Zap, TrendingDown } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { InstaTrapLayout } from './activities/insta-trap/layout';

type Phase = 'INTRO' | 'CALIBRATION' | 'SURVEILLANCE' | 'ANALYSIS';

// Content items for the fake video feed
const contentItems = [
    { title: "Top 10 Satellite Fails 🛰️", subtitle: "Wait for the ending! 😂", image: "/y6-original/assets/spy/viral_video.png" },
    { title: "You Won't Believe This Trend 🔥", subtitle: "#trending #viral", image: "/y6-original/assets/spy/trending_meme.png" },
    { title: "Your Friend Posted a Story!", subtitle: "Tap to view before it expires", image: "/y6-original/assets/spy/friend_story.png" },
    { title: "Suggested For You ✨", subtitle: "Based on your interests", image: "/y6-original/assets/spy/suggested_reel.png" },
];

// Generate varied analysis results based on session metrics
const getPrimaryTrait = (focusScore: number, attentionDrops: number, sessionTime: number) => {
    if (focusScore > 80 && attentionDrops < 3) {
        return { trait: "HYPER-FOCUSED", color: "text-purple-400", desc: "You barely looked away. Perfect for ads!" };
    } else if (focusScore > 70) {
        return { trait: "EASILY HOOKED", color: "text-red-400", desc: "High engagement. Valuable attention." };
    } else if (focusScore > 50 && attentionDrops > 5) {
        return { trait: "CURIOUS BUT RESTLESS", color: "text-orange-400", desc: "Interested but needs constant stimulation." };
    } else if (focusScore > 40) {
        return { trait: "DISTRACTED BUT RE-ENGAGEABLE", color: "text-yellow-400", desc: "Will come back if content is exciting enough." };
    } else if (sessionTime < 15) {
        return { trait: "QUICK SCROLLER", color: "text-cyan-400", desc: "Short attention span. Needs instant hooks." };
    } else {
        return { trait: "BOREDOM-PRONE", color: "text-pink-400", desc: "Easily loses interest. Target with notifications." };
    }
};

const getSecondaryInsight = (focusScore: number, attentionDrops: number) => {
    const insights = [];

    if (attentionDrops < 3) {
        insights.push({ emoji: "🎯", text: "You stayed focused longer than 78% of users your age" });
    } else if (attentionDrops > 6) {
        insights.push({ emoji: "⚠️", text: "Your attention broke " + attentionDrops + " times - perfect for re-engagement notifications" });
    } else {
        insights.push({ emoji: "📊", text: "Your focus pattern matches typical social media users" });
    }

    if (focusScore > 70) {
        insights.push({ emoji: "💎", text: "HIGH VALUE: Advertisers would pay premium rates for your attention" });
    } else if (focusScore < 40) {
        insights.push({ emoji: "🔔", text: "You'd receive more push notifications to bring you back" });
    } else {
        insights.push({ emoji: "🎰", text: "The algorithm would test different content to figure you out" });
    }

    return insights;
};

const getAlgorithmStrategy = (focusScore: number, attentionDrops: number): string[] => {
    const strategies: string[] = [];

    if (focusScore > 60) {
        strategies.push("Show longer videos - you'll watch them");
        strategies.push("Reduce 'Are you still watching?' prompts");
    } else {
        strategies.push("Use more dramatic thumbnails and hooks");
        strategies.push("Send re-engagement notifications after " + Math.max(5, 60 - focusScore) + " minutes");
    }

    if (attentionDrops > 4) {
        strategies.push("Insert content at the exact moment you look away");
        strategies.push("Use sound effects to recapture attention");
    } else {
        strategies.push("Optimize for longer watch sessions");
        strategies.push("Introduce content from new creators gradually");
    }

    return strategies.slice(0, 3);
};

const Station2: React.FC = () => {
    const { recordStationVisit, recordEyeTracking } = useSession();
    const [phase, setPhase] = useState<Phase>('INTRO');

    // Game State
    const [focusScore, setFocusScore] = useState(75);
    const [displayedScore, setDisplayedScore] = useState(75);
    const [sessionTime, setSessionTime] = useState(0);
    const [isWatching, setIsWatching] = useState(true);

    const [dataPoints, setDataPoints] = useState<string[]>([]);
    const [showInstructions, setShowInstructions] = useState(true);
    const [currentContent, setCurrentContent] = useState(0);
    const [attentionDrops, setAttentionDrops] = useState(0);

    // Biometrics (only used for camera UI, attention is simulated for reliability)
    const { status, videoRef, start } = useBiometrics({
        enabled: { gaze: true, blinks: true, headTilt: true, fidget: true },
        onError: (err) => console.error('Biometrics error:', err),
    });

    useEffect(() => { recordStationVisit(2); }, [recordStationVisit]);

    // Surveillance Timer & Data Stream (always runs regardless of biometrics)
    useEffect(() => {
        if (phase !== 'SURVEILLANCE') return;

        const timer = setInterval(() => {
            setSessionTime(prev => prev + 1);

            // Always generate data points for consistent UX
            const events = [
                "Micro-expression: NEUTRAL",
                "Pupil dilation: +2.3mm",
                "Attention vector: LOCKED",
                "Dopamine spike: DETECTED",
                "Identity match: 99.2%",
                "Blink rate: 14/min",
                "Scroll intent: PREDICTED",
                "Engagement: SUSTAINED",
                "Emotional state: CURIOUS",
                "Focus depth: DEEP"
            ];
            setDataPoints(prev => [events[Math.floor(Math.random() * events.length)], ...prev].slice(0, 6));

            // Rotate content every 8 seconds
            if (sessionTime > 0 && sessionTime % 8 === 0) {
                setCurrentContent(prev => (prev + 1) % contentItems.length);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [phase, sessionTime]);

    // Attention score simulation - simplified and always works
    useEffect(() => {
        if (phase !== 'SURVEILLANCE') return;

        // Set initial state
        setFocusScore(75);
        setDisplayedScore(75);
        setIsWatching(true);

        const attentionInterval = setInterval(() => {
            // Always simulate attention fluctuation for educational purposes
            // This runs regardless of whether biometrics work

            setFocusScore(prev => {
                // Random chance of attention drop (simulates looking away)
                const random = Math.random();

                if (random < 0.12) {
                    // 12% chance: Attention drop
                    setIsWatching(false);
                    setAttentionDrops(p => p + 1);
                    return Math.max(25, prev - 18);
                } else if (random < 0.3) {
                    // 18% chance: Slight decrease
                    return Math.max(30, prev - 4);
                } else if (random < 0.7) {
                    // 40% chance: Recovery/increase
                    setIsWatching(true);
                    return Math.min(95, prev + 5);
                } else {
                    // 30% chance: Small variation
                    setIsWatching(true);
                    const variance = (Math.random() - 0.5) * 8;
                    return Math.max(35, Math.min(92, prev + variance));
                }
            });
        }, 600);

        return () => clearInterval(attentionInterval);
    }, [phase]); // Only depend on phase

    // Smooth score display animation
    useEffect(() => {
        const displayInterval = setInterval(() => {
            setDisplayedScore(prev => {
                const diff = focusScore - prev;
                if (Math.abs(diff) < 0.5) return focusScore;
                return prev + diff * 0.2;
            });
        }, 50);
        return () => clearInterval(displayInterval);
    }, [focusScore]);

    const finishSurveillance = () => {
        recordEyeTracking({
            duration: sessionTime,
            attentionScore: Math.round(focusScore),
            gazePatterns: dataPoints
        });
        setPhase('ANALYSIS');
    };

    return (
        <InstaTrapLayout title="Station 2: The Spy" subtitle="Deployment Phase" currentStation={2} color="bg-slate-950">

            {/* === PERSISTENT VIDEO ELEMENT === */}
            {/* This ensures the camera stream never disconnects between phases */}
            <div className={`fixed transition-all duration-700 z-[60] overflow-hidden bg-black border border-slate-700 shadow-2xl
                ${phase === 'CALIBRATION' ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-2xl aspect-video rounded-3xl opacity-100' :
                    phase === 'SURVEILLANCE' ? 'top-20 right-4 w-24 h-16 rounded-lg opacity-80 pointer-events-none' :
                        'top-0 left-0 w-0 h-0 opacity-0 pointer-events-none'}
            `}>
                <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scale-x-[-1]" />

                {/* Calibration Overlay - Enable Camera */}
                {phase === 'CALIBRATION' && status === 'idle' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
                        <button onClick={start} className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all">
                            <Power size={18} /> Enable Camera Feed
                        </button>
                    </div>
                )}

                {/* Loading States */}
                {phase === 'CALIBRATION' && (status === 'requesting_camera' || status === 'loading_models' || status === 'initializing_video') && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
                        <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
                        <p className="text-cyan-400 font-mono text-sm">
                            {status === 'requesting_camera' && 'Allow camera access...'}
                            {status === 'loading_models' && 'Loading surveillance AI...'}
                            {status === 'initializing_video' && 'Initializing feed...'}
                        </p>
                    </div>
                )}

                {phase === 'CALIBRATION' && status === 'ready' && (
                    <div className="absolute inset-0 pointer-events-none border-4 border-cyan-500/30 rounded-3xl animate-pulse">
                        <div className="absolute top-4 left-4 bg-cyan-600/90 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2">
                            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div> LOCKING TARGET
                        </div>
                    </div>
                )}
            </div>

            {/* === INTRO MODAL === */}
            {phase === 'INTRO' && (
                <IntroSequence
                    title="Station 2: The Spy"
                    onComplete={() => setPhase('CALIBRATION')}
                    slides={[
                        {
                            title: "The Attention Economy",
                            subtitle: "The Spy",
                            icon: <Eye className="text-cyan-400" size={40} />,
                            description: (
                                <>
                                    <p>Tech companies don't just want your money. They want your <span className="text-cyan-400 font-bold">time</span>.</p>
                                    <p className="mt-4 text-sm text-slate-400">Every second you watch is a second they sell.</p>
                                </>
                            ),
                            color: "text-cyan-400"
                        },
                        {
                            title: "Engagement Hacking",
                            subtitle: "The Mechanism",
                            icon: <Target className="text-red-400" size={40} />,
                            description: (
                                <>
                                    <p>We track your gaze 60 times per second.</p>
                                    <p className="mt-4 text-slate-300">If you look away, we use psychology to pull you back.</p>
                                </>
                            ),
                            color: "text-red-400"
                        },
                        {
                            title: "Start Surveillance",
                            subtitle: "Mission Objective",
                            icon: <Power className="text-cyan-400" size={40} />,
                            description: "Grant camera access to initialize the attention tracking algorithm.",
                            buttonText: "INITIALIZE SYSTEM",
                            color: "text-cyan-400"
                        }
                    ]}
                />
            )}

            {/* === CALIBRATION === */}
            {phase === 'CALIBRATION' && (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8 pt-96">
                    {/* Video is handled by persistent element above */}
                    <div className="max-w-2xl w-full space-y-6 mt-32 relative z-10">
                        <div className="bg-slate-900/80 backdrop-blur p-6 rounded-xl border border-slate-800">
                            <h2 className="text-2xl font-black text-white flex items-center justify-center gap-2 mb-2"><Target className="text-cyan-400" /> Calibrate Sensors</h2>
                            <p className="text-slate-400">Ensure the target is centered in the frame.</p>
                        </div>

                        {status === 'ready' ? (
                            <button onClick={() => setPhase('SURVEILLANCE')} className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 animate-bounce-soft shadow-xl">
                                TARGET LOCKED - START FEED <ChevronRight />
                            </button>
                        ) : (
                            <div className="text-slate-500 text-sm animate-pulse">
                                {status === 'idle' && 'Click "Enable Camera Feed" above...'}
                                {status === 'requesting_camera' && 'Waiting for camera permission...'}
                                {status === 'loading_models' && 'Loading surveillance AI...'}
                                {status === 'initializing_video' && 'Starting video feed...'}
                                {status === 'error' && 'Camera error - please refresh and try again'}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* === SURVEILLANCE (GAME) === */}
            {phase === 'SURVEILLANCE' && (
                <div className="h-full flex flex-col lg:flex-row bg-gradient-to-br from-slate-950 via-black to-slate-900 relative overflow-hidden">

                    {/* Instructions Panel (Left side on desktop) */}
                    <div className="hidden lg:flex flex-col w-80 p-6 space-y-4 border-r border-slate-800 bg-slate-950/50">
                        {showInstructions && (
                            <>
                                <div className="flex items-center gap-3 text-cyan-400">
                                    <Info size={24} />
                                    <h3 className="font-bold text-lg">What's Happening?</h3>
                                </div>
                                <div className="space-y-3 text-sm text-slate-300">
                                    <p>
                                        <span className="text-white font-bold">This is surveillance technology.</span> The AI is watching your eyes to measure your attention.
                                    </p>
                                    <div className="bg-slate-800/50 p-3 rounded-lg space-y-2">
                                        <div className="flex items-center gap-2 text-green-400">
                                            <Eye size={14} /> <span>Looking at screen = Score goes UP</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-red-400">
                                            <TrendingDown size={14} /> <span>Look away = Score drops!</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-400 text-xs italic">
                                        Real social media apps track your attention this way to keep you hooked!
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowInstructions(false)}
                                    className="text-xs text-slate-500 hover:text-slate-300 underline"
                                >
                                    Hide instructions
                                </button>
                            </>
                        )}

                        {/* Live Stats */}
                        <div className="mt-auto space-y-4">
                            <h4 className="font-mono text-xs text-slate-500 uppercase">Your Session Stats</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
                                    <div className="text-xl font-bold text-white">{sessionTime}s</div>
                                    <div className="text-xs text-slate-500">Watch Time</div>
                                </div>
                                <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
                                    <div className="text-xl font-bold text-red-400">{attentionDrops}</div>
                                    <div className="text-xs text-slate-500">Attention Lapses</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Surveillance Area */}
                    <div className="flex-1 flex flex-col relative">
                        {/* HUD Header */}
                        <div className="absolute top-0 left-0 w-full p-4 z-20 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent">
                            <div className="flex gap-3 flex-wrap">
                                <div className="bg-red-900/40 backdrop-blur border border-red-500/30 px-3 py-1.5 rounded-lg text-red-500 font-mono text-xs flex items-center gap-2">
                                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> REC
                                </div>
                                <div className={`backdrop-blur border px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-2 transition-all duration-300 ${isWatching ? 'bg-green-900/40 border-green-500/30 text-green-400' : 'bg-red-900/40 border-red-500/30 text-red-400 animate-pulse'}`}>
                                    <Target size={12} /> {isWatching ? 'TARGET LOCKED' : 'SIGNAL WEAK'}
                                </div>
                                <div className="bg-slate-900/60 backdrop-blur border border-slate-700 px-3 py-1.5 rounded-lg text-cyan-400 font-mono text-xs">
                                    ⏱ {Math.floor(sessionTime / 60)}:{String(sessionTime % 60).padStart(2, '0')}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Attention Score</div>
                                <div className={`text-3xl font-black font-mono transition-colors duration-300 ${displayedScore > 60 ? 'text-green-500' : displayedScore > 35 ? 'text-yellow-500' : 'text-red-500'}`}>
                                    {Math.round(displayedScore)}%
                                </div>
                                {/* Attention bar */}
                                <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${displayedScore > 60 ? 'bg-green-500' : displayedScore > 35 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                        style={{ width: `${displayedScore}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Distraction Alert Overlay */}
                        {!isWatching && (
                            <div className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center">
                                <div className="bg-red-900/30 backdrop-blur-sm rounded-3xl p-8 text-center animate-pulse">
                                    <AlertTriangle size={48} className="text-red-500 mx-auto mb-4" />
                                    <div className="text-red-500 font-black text-3xl uppercase tracking-tight">Attention Dropping!</div>
                                    <div className="text-red-400 text-sm mt-2">Look back at the screen...</div>
                                </div>
                            </div>
                        )}

                        {/* HUD Footer (Data Stream) */}
                        <div className="absolute bottom-0 left-0 w-full p-4 z-20 bg-gradient-to-t from-black/90 via-black/70 to-transparent">
                            <div className="flex items-end justify-between gap-4">
                                <div className="flex-1 max-w-md space-y-1 font-mono text-[11px]">
                                    <div className="text-slate-500 text-[10px] uppercase mb-2 flex items-center gap-2">
                                        <Zap size={12} className="text-cyan-400" /> Live Data Extraction
                                    </div>
                                    {dataPoints.map((point, i) => (
                                        <div
                                            key={`${point}-${i}`}
                                            className={`truncate transition-all duration-300 ${i === 0 ? 'text-cyan-400 font-bold' : i === 1 ? 'text-cyan-400/70' : 'text-slate-600'}`}
                                        >
                                            {`> ${point}`}
                                        </div>
                                    ))}
                                </div>
                                <button onClick={finishSurveillance} className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-red-900/30">
                                    <Pause size={16} /> STOP EXTRACTION
                                </button>
                            </div>
                        </div>

                        {/* Main Content (The "Bait") */}
                        <div className="flex-1 flex items-center justify-center relative pt-20 pb-32">
                            {/* Fake Content Layer - Now with rotating content */}
                            <div className="max-w-sm w-full aspect-[9/16] bg-slate-900 rounded-2xl overflow-hidden relative shadow-2xl border-2 border-slate-700">
                                <img
                                    src={contentItems[currentContent].image}
                                    alt="Content"
                                    className="w-full h-full object-cover transition-opacity duration-500"
                                    onError={(e) => {
                                        // Fallback gradient if image fails
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                                {/* Fallback gradient background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 -z-10" />

                                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                                    <h3 className="text-white font-bold text-xl">{contentItems[currentContent].title}</h3>
                                    <p className="text-slate-300 text-sm">{contentItems[currentContent].subtitle}</p>
                                    <div className="flex items-center gap-4 mt-3 text-white/70 text-xs">
                                        <span>❤️ 24.5K</span>
                                        <span>💬 1.2K</span>
                                        <span>↗️ Share</span>
                                    </div>
                                </div>

                                {/* Video progress simulation */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                                    <div
                                        className="h-full bg-white transition-all duration-1000 ease-linear"
                                        style={{ width: `${((sessionTime % 8) / 8) * 100}%` }}
                                    />
                                </div>
                            </div>

                            {/* Scanner Overlay Layer */}
                            <div className="absolute inset-0 pointer-events-none">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[500px] border-2 border-cyan-500/20 rounded-2xl">
                                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500"></div>
                                    <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-500"></div>
                                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-500"></div>
                                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-500"></div>
                                    <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent absolute animate-scan"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile instructions (shown at top on mobile) */}
                    <div className="lg:hidden absolute top-24 left-4 right-4 z-10">
                        <div className="bg-slate-900/90 backdrop-blur-sm rounded-lg p-3 text-xs text-slate-300 flex items-center gap-2 border border-slate-700">
                            <Eye size={16} className="text-cyan-400 flex-shrink-0" />
                            <span>Keep your eyes on the video! Your attention score drops when you look away.</span>
                        </div>
                    </div>
                </div>
            )}

            {/* === ANALYSIS (RESULTS) - SHOCK REVEAL === */}
            {phase === 'ANALYSIS' && (
                <div className="h-full flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-b from-red-950/20 via-slate-950 to-slate-950 overflow-y-auto">
                    <div className="max-w-5xl w-full space-y-8 py-8">

                        {/* SHOCKING HEADER */}
                        <div className="text-center space-y-4 animate-fade-in">
                            <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse">
                                <AlertTriangle size={16} /> DATA EXTRACTION COMPLETE
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
                                We know <span className="text-red-500">everything</span>.
                            </h1>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                                In just <span className="text-white font-bold">{sessionTime} seconds</span>, here's what we learned about you...
                            </p>
                        </div>

                        {/* DATA CARDS - What we collected */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">👁️</div>
                                <div className="text-2xl font-black text-white">{sessionTime}s</div>
                                <div className="text-xs text-slate-400">Eyes Tracked</div>
                            </div>
                            <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">😵</div>
                                <div className="text-2xl font-black text-red-400">{attentionDrops}</div>
                                <div className="text-xs text-slate-400">Times You Looked Away</div>
                            </div>
                            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">🧠</div>
                                <div className="text-2xl font-black text-cyan-400">{Math.round(focusScore)}%</div>
                                <div className="text-xs text-slate-400">Focus Score</div>
                            </div>
                            <div className="bg-slate-900 border border-green-500/30 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">💰</div>
                                <div className="text-2xl font-black text-green-400">£{(sessionTime * 0.43).toFixed(2)}</div>
                                <div className="text-xs text-slate-400">You Earned Them</div>
                            </div>
                        </div>

                        {/* THE ALGORITHM'S VERDICT - Made clear */}
                        {(() => {
                            const traitData = getPrimaryTrait(focusScore, attentionDrops, sessionTime);
                            const insights = getSecondaryInsight(focusScore, attentionDrops);
                            const strategies = getAlgorithmStrategy(focusScore, attentionDrops);

                            return (
                                <div className="bg-gradient-to-r from-red-900/30 via-slate-900 to-red-900/30 border-2 border-red-500/40 rounded-3xl p-6 md:p-8 space-y-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                                            <Zap size={20} className="text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-red-400 uppercase">The Algorithm's Verdict</h3>
                                            <p className="text-xs text-slate-500">What the AI decided about you</p>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* What the algorithm categorized you as */}
                                        <div className="space-y-4">
                                            <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-700">
                                                <div className="text-xs text-slate-500 mb-1">PRIMARY TRAIT DETECTED</div>
                                                <div className={`text-xl font-black ${traitData.color}`}>
                                                    {traitData.trait}
                                                </div>
                                                <div className="text-xs text-slate-400 mt-1 italic">"{traitData.desc}"</div>
                                            </div>
                                            <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-700">
                                                <div className="text-xs text-slate-500 mb-1">VULNERABILITY SCORE</div>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
                                                        <div className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-full" style={{ width: `${Math.min(95, 60 + attentionDrops * 2)}%` }} />
                                                    </div>
                                                    <span className="text-red-400 font-bold">{Math.min(95, 60 + attentionDrops * 2)}%</span>
                                                </div>
                                            </div>

                                            {/* Secondary Insights */}
                                            <div className="space-y-2">
                                                {insights.map((insight, i) => (
                                                    <div key={i} className="bg-slate-950/30 rounded-lg p-3 border border-slate-800 flex items-center gap-3">
                                                        <span className="text-xl">{insight.emoji}</span>
                                                        <span className="text-xs text-slate-300">{insight.text}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Algorithm's STRATEGY for you */}
                                        <div className="bg-slate-950 rounded-xl p-5 border border-cyan-500/30 space-y-4">
                                            <div className="text-xs text-cyan-400 font-bold uppercase flex items-center gap-2">
                                                <Info size={14} /> How The Algorithm Will Target You:
                                            </div>
                                            <ul className="space-y-3 text-sm text-slate-300">
                                                {strategies.map((strategy, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <span className="text-red-400 mt-1">→</span>
                                                        <span><strong className="text-white">{strategy}</strong></span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className="pt-3 border-t border-slate-700">
                                                <p className="text-xs text-slate-500 italic">
                                                    Based on {attentionDrops} attention drops in {sessionTime}s
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* The money reveal */}
                                    <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                                        <div className="text-center md:text-left">
                                            <div className="text-sm text-green-400 font-bold">💵 YOUR ATTENTION = THEIR MONEY</div>
                                            <div className="text-slate-400 text-xs mt-1">Your {sessionTime}-second session was worth approximately</div>
                                        </div>
                                        <div className="text-4xl font-black text-green-400">£{(sessionTime * 0.43).toFixed(2)}</div>
                                    </div>
                                </div>
                            );
                        })()}

                        {/* THE UNCOMFORTABLE TRUTH */}
                        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 md:p-8 text-center space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-2xl md:text-3xl font-black text-white">
                                    Wait... that wasn't Jamie being watched.
                                </h3>
                                <p className="text-4xl md:text-5xl font-black">
                                    That was <span className="text-red-500 underline decoration-4 decoration-red-400">YOU</span>.
                                </p>
                            </div>

                            <div className="max-w-2xl mx-auto space-y-4 text-slate-300">
                                <p className="text-lg">
                                    The algorithm doesn't care who it watches. <strong className="text-white">It just collects data.</strong>
                                </p>
                                <p className="text-sm text-slate-400 italic">
                                    If {sessionTime} seconds of tracking felt uncomfortable to you... imagine doing this for <strong className="text-white">3+ hours every day</strong>. That's what happens to millions of young people.
                                </p>
                            </div>

                            <button
                                onClick={() => window.location.href = '/y6-original/station-3'}
                                className="group bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-10 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-900/30 mx-auto"
                            >
                                <span>CONTINUE TO STATION 3</span>
                                <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </InstaTrapLayout>
    );
};

export default Station2;
