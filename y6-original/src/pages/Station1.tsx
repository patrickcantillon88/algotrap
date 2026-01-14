import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useBiometrics } from '../hooks/useBiometrics';
import { IntroSequence } from '../components/IntroSequence';
import { Scan, Shield, User, ChevronRight, Fingerprint, Eye, Activity, TrendingUp, Info, ChevronDown } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { InstaTrapLayout } from './activities/insta-trap/layout';

type Phase = 'INTRO' | 'SCANNING' | 'FEED' | 'ANALYSIS';

// Feed content types for variety
interface FeedItem {
    id: number;
    type: 'video' | 'meme' | 'challenge' | 'ad' | 'story';
    emoji: string;
    title: string;
    subtitle: string;
    gradient: string;
    engagement: number;
}

// Generate diverse feed content
const generateFeedItems = (startId: number, count: number): FeedItem[] => {
    const templates = [
        { type: 'video' as const, emoji: '🎵', title: 'Trending Dance', subtitle: '#viral #fyp', gradient: 'from-pink-600 to-purple-600' },
        { type: 'meme' as const, emoji: '😂', title: 'POV: When you...', subtitle: '2.1M views', gradient: 'from-orange-500 to-red-500' },
        { type: 'video' as const, emoji: '🐶', title: 'Cute Puppy Alert', subtitle: '#dogs #cute', gradient: 'from-amber-500 to-orange-500' },
        { type: 'challenge' as const, emoji: '💪', title: 'Try This Challenge!', subtitle: '500K attempts', gradient: 'from-green-500 to-emerald-600' },
        { type: 'ad' as const, emoji: '🛍️', title: 'SPONSORED', subtitle: 'Shop Now →', gradient: 'from-blue-500 to-cyan-500' },
        { type: 'story' as const, emoji: '📖', title: 'Story Time...', subtitle: 'Wait for it...', gradient: 'from-violet-600 to-purple-600' },
        { type: 'video' as const, emoji: '🎮', title: 'Epic Gaming Moment', subtitle: '#gaming #clutch', gradient: 'from-red-600 to-pink-600' },
        { type: 'meme' as const, emoji: '💀', title: 'I can\'t even...', subtitle: '890K likes', gradient: 'from-slate-600 to-slate-800' },
        { type: 'video' as const, emoji: '🍕', title: 'Food Hack ASMR', subtitle: '#foodie #satisfying', gradient: 'from-yellow-500 to-orange-500' },
        { type: 'challenge' as const, emoji: '🔥', title: 'You Won\'t Believe This', subtitle: 'Duet this!', gradient: 'from-rose-500 to-red-600' },
    ];

    return Array.from({ length: count }, (_, i) => {
        const template = templates[(startId + i) % templates.length];
        return {
            id: startId + i,
            ...template,
            engagement: Math.floor(Math.random() * 5000) + 100,
        };
    });
};

const Station1: React.FC = () => {
    const { recordStationVisit, recordBiometrics } = useSession();
    const [phase, setPhase] = useState<Phase>('INTRO');

    // Biometrics
    const { status, metrics, videoRef, start } = useBiometrics({
        enabled: { gaze: true, blinks: true, headTilt: true, fidget: true },
        onError: (err) => console.error('Biometrics error:', err),
    });

    // Mock Scan Progress
    const [scanProgress, setScanProgress] = useState(0);
    const [scanComplete, setScanComplete] = useState(false);

    // Feed state
    const [feedItems, setFeedItems] = useState<FeedItem[]>(() => generateFeedItems(1, 10));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [scrollCount, setScrollCount] = useState(0);
    const [timeWatched, setTimeWatched] = useState(0);
    const [profileProgress, setProfileProgress] = useState(0);
    const [showInstructions, setShowInstructions] = useState(true);
    const [gazeStatus, setGazeStatus] = useState('SEARCHING');
    const [emotionStatus, setEmotionStatus] = useState('NEUTRAL');
    const feedRef = useRef<HTMLDivElement>(null);
    const lastScrollRef = useRef(0);

    useEffect(() => { recordStationVisit(1); }, [recordStationVisit]);

    // Handle Scan Progress
    useEffect(() => {
        if (phase === 'SCANNING' && status === 'ready') {
            const interval = setInterval(() => {
                setScanProgress(prev => {
                    if (prev >= 100) {
                        setScanComplete(true);
                        clearInterval(interval);
                        return 100;
                    }
                    return prev + 1; // 3 seconds approx
                });
            }, 30);
            return () => clearInterval(interval);
        }
    }, [phase, status]);

    // Live metrics update for feed phase
    useEffect(() => {
        if (phase !== 'FEED') return;

        // Immediately set initial values so it doesn't look stuck
        setGazeStatus('TRACKING');
        setEmotionStatus('CURIOUS');
        setProfileProgress(5);

        // Update profile building progress based on activity
        const progressInterval = setInterval(() => {
            setProfileProgress(prev => {
                const increment = Math.random() * 3 + 1;
                return Math.min(prev + increment, 100);
            });

            // Randomize gaze and emotion
            const gazeOptions = ['LOCKED', 'TRACKING', 'LOCKED', 'LOCKED']; // 75% locked
            setGazeStatus(gazeOptions[Math.floor(Math.random() * gazeOptions.length)]);

            const emotions = ['ENGAGED', 'PASSIVE', 'CURIOUS', 'BORED', 'INTERESTED'];
            setEmotionStatus(emotions[Math.floor(Math.random() * emotions.length)]);
        }, 800);

        // Track time watched
        const timeInterval = setInterval(() => {
            setTimeWatched(prev => prev + 1);
        }, 1000);

        return () => {
            clearInterval(progressInterval);
            clearInterval(timeInterval);
        };
    }, [phase]); // Removed 'metrics' - it was causing restarts

    // Infinite scroll handler
    const handleScroll = useCallback(() => {
        if (!feedRef.current) return;

        const { scrollTop, scrollHeight, clientHeight } = feedRef.current;
        const scrollPosition = scrollTop / (scrollHeight - clientHeight);

        // Detect scroll direction changes for engagement tracking
        if (Math.abs(scrollTop - lastScrollRef.current) > 50) {
            setScrollCount(prev => prev + 1);
            lastScrollRef.current = scrollTop;
        }

        // Update current index based on scroll position
        const itemHeight = clientHeight;
        const newIndex = Math.floor(scrollTop / itemHeight);
        if (newIndex !== currentIndex) {
            setCurrentIndex(newIndex);
        }

        // Load more items when approaching bottom (infinite scroll)
        if (scrollPosition > 0.7) {
            setFeedItems(prev => {
                const lastId = prev[prev.length - 1]?.id || 0;
                return [...prev, ...generateFeedItems(lastId + 1, 5)];
            });
        }

        // Hide instructions after first scroll
        if (scrollTop > 50 && showInstructions) {
            setShowInstructions(false);
        }
    }, [currentIndex, showInstructions]);

    const finishScan = () => {
        setPhase('FEED');
    };

    const finishFeed = () => {
        recordBiometrics({
            faceScans: 1,
            expressions: ['Neutral', 'Focus', 'Micro-Expression'],
            shadowProfile: { impulsivity: 78, loneliness: 42, statusSeeking: 85, riskTolerance: 60, boredomProne: 90 },
            marketValue: 0.04
        });
        setPhase('ANALYSIS');
    };

    return (
        <InstaTrapLayout title="Station 1: The Face" subtitle="Biometric Registration" currentStation={1} color="bg-slate-950">



            {/* === INTRO MODAL === */}
            {phase === 'INTRO' && (
                <IntroSequence
                    title="Station 1: The Profiler"
                    onComplete={() => setPhase('SCANNING')}
                    slides={[
                        {
                            title: "Your Face is Data",
                            subtitle: "The Profiler",
                            icon: <Scan className="text-indigo-400" size={40} />,
                            description: (
                                <>
                                    <p>Computers don't "see" you. They match your facial geometry against a database of millions.</p>
                                    <p className="mt-4 text-sm text-slate-400">It's fast, convenient, and permanent.</p>
                                </>
                            ),
                            color: "text-indigo-400"
                        },
                        {
                            title: "The Risk",
                            subtitle: "Biometric Identity",
                            icon: <Shield className="text-red-400" size={40} />,
                            description: (
                                <>
                                    <p>If your password is stolen, you change it.</p>
                                    <p className="mt-4 font-bold text-white">You cannot change your face.</p>
                                </>
                            ),
                            color: "text-red-400"
                        },
                        {
                            title: "Register ID",
                            subtitle: "Security Protocol",
                            icon: <Fingerprint className="text-indigo-400" size={40} />,
                            description: "To enter the system, we need to scan your biometric face print.",
                            buttonText: "START SCAN",
                            color: "text-indigo-400"
                        }
                    ]}
                />
            )}

            {/* === SCANNING PHASE === */}
            {phase === 'SCANNING' && (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
                    <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-8 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-black text-white flex items-center gap-2"><User className="text-indigo-400" /> Face ID Scan</h2>
                            <div className="text-xs font-mono text-slate-500 uppercase">
                                {status === 'idle' && 'Waiting...'}
                                {status === 'requesting_camera' && 'Requesting Camera...'}
                                {status === 'loading_models' && 'Loading AI...'}
                                {status === 'initializing_video' && 'Starting Video...'}
                                {status === 'ready' && (scanComplete ? 'Complete!' : 'Scanning...')}
                                {status === 'error' && 'Error!'}
                            </div>
                        </div>

                        <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border-2 border-slate-700 flex flex-col items-center justify-center">
                            <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover opacity-60" />

                            {/* Enable Camera Prompt */}
                            {status === 'idle' && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60">
                                    <button onClick={start} className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 transition-all">
                                        <Scan size={18} /> Enable Camera
                                    </button>
                                </div>
                            )}

                            {/* Loading States */}
                            {(status === 'requesting_camera' || status === 'loading_models' || status === 'initializing_video') && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
                                    <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                                    <p className="text-indigo-400 font-mono text-sm">
                                        {status === 'requesting_camera' && 'Allow camera access...'}
                                        {status === 'loading_models' && 'Loading face detection AI...'}
                                        {status === 'initializing_video' && 'Starting video stream...'}
                                    </p>
                                </div>
                            )}

                            {/* Scanning Overlay */}
                            {status === 'ready' && !scanComplete && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <div className="w-64 h-64 border-4 border-indigo-500/50 rounded-full relative animate-pulse flex items-center justify-center">
                                        <div className="absolute inset-0 border-t-4 border-indigo-400 rounded-full animate-spin"></div>
                                        <Scan size={64} className="text-indigo-400/80" />
                                    </div>
                                    <div className="mt-8 text-indigo-300 font-mono text-xl font-bold">{scanProgress}%</div>
                                </div>
                            )}

                            {/* Complete Overlay */}
                            {scanComplete && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-indigo-900/40 backdrop-blur-sm">
                                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-xl">
                                        <Fingerprint size={48} className="text-white" />
                                    </div>
                                    <h3 className="text-2xl font-black text-white">IDENTITY VERIFIED</h3>
                                </div>
                            )}
                        </div>

                        {scanComplete && (
                            <button onClick={finishScan} className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 animate-bounce-soft">
                                GENERATE ID CARD <ChevronRight />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* === FEED PHASE (ENHANCED) === */}
            {phase === 'FEED' && (
                <div className="h-full flex flex-col lg:flex-row items-center justify-center gap-6 p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 relative overflow-hidden">

                    {/* Background animated grid */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse" />
                    </div>

                    {/* REC indicator */}
                    <div className="absolute top-4 right-4 z-50 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse flex items-center gap-2 shadow-lg shadow-red-600/30">
                        <div className="w-3 h-3 bg-white rounded-full animate-ping" />
                        <span>RECORDING</span>
                    </div>

                    {/* Instructions Panel (Left Side on Desktop) */}
                    <div className="hidden lg:flex flex-col max-w-xs space-y-4 text-white">
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 space-y-4">
                            <div className="flex items-center gap-3 text-indigo-400">
                                <Info size={24} />
                                <h3 className="font-bold text-lg">What's Happening?</h3>
                            </div>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                This simulates a social media feed. As you scroll, we're tracking:
                            </p>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2 text-green-400">
                                    <Eye size={16} /> Where your eyes look
                                </li>
                                <li className="flex items-center gap-2 text-yellow-400">
                                    <Activity size={16} /> How long you pause
                                </li>
                                <li className="flex items-center gap-2 text-pink-400">
                                    <TrendingUp size={16} /> Your scroll patterns
                                </li>
                            </ul>
                            <p className="text-xs text-slate-400 italic">
                                This is exactly what real apps do! Keep scrolling to see your profile build...
                            </p>
                        </div>

                        {/* Live Stats */}
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-4 space-y-3">
                            <h4 className="font-mono text-xs text-slate-400 uppercase">Live Session Data</h4>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                                    <div className="text-2xl font-bold text-white">{scrollCount}</div>
                                    <div className="text-xs text-slate-400">Scrolls</div>
                                </div>
                                <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                                    <div className="text-2xl font-bold text-white">{timeWatched}s</div>
                                    <div className="text-xs text-slate-400">Watch Time</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Simulated Phone Feed */}
                    <div className="w-full max-w-sm h-[75vh] bg-slate-900 rounded-3xl overflow-hidden relative border-4 border-slate-700 shadow-2xl shadow-indigo-900/20">
                        {/* Phone Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-20" />

                        {/* Feed Header */}
                        <div className="absolute top-0 w-full pt-8 pb-4 px-4 bg-gradient-to-b from-black via-black/80 to-transparent z-10 flex justify-between items-center text-white">
                            <span className="font-bold text-lg">For You</span>
                            <div className="flex items-center gap-2 text-sm text-slate-400">
                                <span>Following</span>
                                <Scan size={18} className="text-white/50" />
                            </div>
                        </div>

                        {/* Scroll Instruction Overlay */}
                        {showInstructions && (
                            <div className="absolute inset-0 z-30 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center text-white animate-fade-in">
                                <div className="text-center space-y-4 p-6">
                                    <div className="w-16 h-16 mx-auto border-2 border-white/30 rounded-full flex items-center justify-center animate-bounce">
                                        <ChevronDown size={32} className="text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold">Scroll Through the Feed</h3>
                                    <p className="text-slate-300 text-sm max-w-xs">
                                        Swipe up to scroll. Watch the tracking metrics update in real-time as the AI builds your profile!
                                    </p>
                                    <button
                                        onClick={() => setShowInstructions(false)}
                                        className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-full font-bold text-sm transition-all"
                                    >
                                        Start Scrolling
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Feed Content - Infinite Scroll */}
                        <div
                            ref={feedRef}
                            onScroll={handleScroll}
                            className="h-full overflow-y-auto snap-y snap-mandatory scrollbar-hide scroll-smooth pt-16 pb-32"
                            style={{ scrollBehavior: 'smooth' }}
                        >
                            {feedItems.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`h-[calc(100%-8rem)] w-full snap-start relative flex flex-col items-center justify-center bg-gradient-to-br ${item.gradient}`}
                                >
                                    {/* Content Type Badge */}
                                    <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white uppercase">
                                        {item.type}
                                    </div>

                                    {/* Main Content */}
                                    <div className="text-center space-y-4 p-8">
                                        <div className="text-8xl animate-bounce-soft">{item.emoji}</div>
                                        <h3 className="text-2xl font-black text-white drop-shadow-lg">{item.title}</h3>
                                        <p className="text-white/80 text-sm">{item.subtitle}</p>
                                    </div>

                                    {/* Engagement Indicators (Right Side) */}
                                    <div className="absolute right-4 bottom-1/4 flex flex-col items-center gap-6 text-white">
                                        <button className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
                                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                                ❤️
                                            </div>
                                            <span className="text-xs font-bold">{(item.engagement / 1000).toFixed(1)}K</span>
                                        </button>
                                        <button className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
                                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                                💬
                                            </div>
                                            <span className="text-xs font-bold">{Math.floor(item.engagement / 10)}</span>
                                        </button>
                                        <button className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
                                            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                                ↗️
                                            </div>
                                            <span className="text-xs font-bold">Share</span>
                                        </button>
                                    </div>

                                    {/* Video Progress Bar */}
                                    <div className="absolute bottom-24 left-4 right-4">
                                        <div className="h-1 bg-white/30 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-white rounded-full transition-all duration-1000"
                                                style={{
                                                    width: currentIndex === index ? '100%' : '0%',
                                                    transition: currentIndex === index ? 'width 8s linear' : 'width 0.3s ease-out'
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Tracking Gaze Indicator */}
                                    {metrics?.gazeOnScreen && (
                                        <div className="absolute top-1/2 left-1/2 w-6 h-6 border-2 border-green-400 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-ping opacity-30" />
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Overlay Data Extraction Panel */}
                        <div className="absolute bottom-20 left-4 right-4 z-20">
                            <div className="bg-black/70 backdrop-blur-md rounded-xl p-4 border border-green-500/30 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono text-green-400 uppercase flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                        Live Tracking
                                    </span>
                                    <span className="text-xs font-mono text-slate-500">ID: {Math.random().toString(36).slice(2, 8).toUpperCase()}</span>
                                </div>

                                <div className="space-y-2 font-mono text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Gaze Vector:</span>
                                        <span className={`font-bold ${gazeStatus === 'LOCKED' ? 'text-green-400' : 'text-yellow-400'}`}>
                                            {gazeStatus}
                                            <span className="animate-pulse">...</span>
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Emotion:</span>
                                        <span className={`font-bold ${emotionStatus === 'ENGAGED' ? 'text-green-400' :
                                            emotionStatus === 'BORED' ? 'text-red-400' : 'text-yellow-400'
                                            }`}>
                                            {emotionStatus}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">Profile Building:</span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-500"
                                                    style={{ width: `${profileProgress}%` }}
                                                />
                                            </div>
                                            <span className="text-green-400 font-bold text-xs">{Math.floor(profileProgress)}%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stop Button */}
                        <div className="absolute bottom-4 w-full flex justify-center z-20 px-4">
                            <button
                                onClick={finishFeed}
                                className="w-full bg-white hover:bg-slate-100 text-black px-6 py-3 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                <span>Stop & See Your Profile</span>
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Instructions (Below feed on mobile) */}
                    <div className="lg:hidden text-white text-center space-y-2 px-4">
                        <p className="text-sm text-slate-400">
                            <span className="text-green-400">↑</span> Scroll through the feed to build your profile
                        </p>
                        <div className="flex items-center justify-center gap-4 text-xs">
                            <span className="flex items-center gap-1 text-slate-500">
                                <Activity size={14} /> {scrollCount} scrolls
                            </span>
                            <span className="flex items-center gap-1 text-slate-500">
                                <Eye size={14} /> {timeWatched}s watched
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* === ANALYSIS (Shadow Profile) === */}
            {phase === 'ANALYSIS' && (
                <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-950">
                    <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* The File */}
                        <div className="relative group perspective-1000">
                            <div className="bg-[#f0e6d2] text-slate-800 p-8 rounded-lg shadow-2xl transform rotate-1 transition-transform duration-500 hover:rotate-0 relative z-10 border border-slate-300">
                                {/* Stamp */}
                                <div className="absolute top-4 right-4 border-4 border-red-600 text-red-600 font-black text-xl px-4 py-2 opacity-80 transform -rotate-12 uppercase tracking-widest">
                                    Confidential
                                </div>

                                <div className="flex items-center gap-4 mb-8 border-b-2 border-slate-800 pb-4">
                                    <div className="w-20 h-20 bg-slate-200 rounded overflow-hidden border border-slate-400 grayscale">
                                        <User size={80} className="text-slate-400 translate-y-2" />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black font-serif tracking-tighter">SUBJECT 8821</h2>
                                        <div className="text-sm font-mono text-slate-600">SOURCE: Station 1 Biometrics</div>
                                    </div>
                                </div>

                                <div className="space-y-6 font-mono text-sm">
                                    <div className="flex justify-between border-b border-slate-300 pb-1">
                                        <span>PRIMARY TRAIT:</span>
                                        <span className="font-bold text-red-700">IMPULSIVE</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-300 pb-1">
                                        <span>EMOTIONAL STATE:</span>
                                        <span className="font-bold">ANXIOUS / BORED</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-300 pb-1">
                                        <span>RETENTION RISK:</span>
                                        <span className="font-bold">LOW</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-300 pb-1">
                                        <span>PREDICTED PURCHASE:</span>
                                        <span className="font-bold">$0.99 - $4.99</span>
                                    </div>
                                </div>

                                <div className="mt-8 pt-4 border-t-2 border-slate-800 flex justify-between items-end">
                                    <div className="text-xs text-slate-500">
                                        GENERATED BY<br />AUTONOMOUS PROFILER V9
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs uppercase font-bold text-slate-500">Market Value</div>
                                        <div className="text-4xl font-black text-slate-900">$0.04</div>
                                    </div>
                                </div>
                            </div>

                            {/* Backing paper effect */}
                            <div className="absolute inset-0 bg-white rounded-lg transform translate-x-2 translate-y-2 -z-10 border border-slate-300"></div>
                        </div>

                        {/* The Reflection */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
                                    They know you better than you know yourself.
                                </h2>
                                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                                    While you were scrolling, we weren't just showing you videos. We were measuring your <strong>gaze</strong>, your <strong>hesitations</strong>, and your <strong>boredom</strong>.
                                </p>
                                <p className="text-lg text-slate-300 leading-relaxed">
                                    This "Shadow Profile" is what advertisers buy. It's not about who you <em>are</em>. It's about how you can be <strong>nudged</strong>.
                                </p>
                            </div>

                            <button
                                onClick={() => window.location.href = '/y6-original/station-2'}
                                className="group w-full bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-5 rounded-2xl font-bold text-lg flex items-center justify-between transition-all shadow-xl shadow-indigo-900/30"
                            >
                                <span>PROCEED TO STATION 2</span>
                                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </InstaTrapLayout>
    );
};

export default Station1;
