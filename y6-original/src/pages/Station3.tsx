import React, { useState, useEffect, useRef } from 'react';
import { useBiometrics } from '../hooks/useBiometrics';
import { IntroSequence } from '../components/IntroSequence';
import { Gamepad2, FileText, CheckCircle2, AlertTriangle, ChevronRight, Lock, Download, Shield, Zap, Info, Smartphone } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { InstaTrapLayout } from './activities/insta-trap/layout';
import { TapGame } from '../components/games/TapGame';
import html2canvas from 'html2canvas';

type Phase = 'BRIEFING' | 'INTRO' | 'TOS' | 'GAME' | 'REVEAL';

// Game Configuration
const GAME_TARGETS = [
    { id: '1', text: 'GPS LOCATION', points: 10, timeVisible: 3500, emoji: '📍' },
    { id: '2', text: 'CONTACTS', points: 20, timeVisible: 3000, emoji: '📇' },
    { id: '3', text: 'PHOTOS', points: 50, timeVisible: 2500, emoji: '📸' },
    { id: '4', text: 'MESSAGES', points: 30, timeVisible: 2700, emoji: '💬' },
    { id: '5', text: 'BROWSING HISTORY', points: 40, timeVisible: 2800, emoji: '🔍' },
    { id: '6', text: 'MICROPHONE', points: 60, timeVisible: 2400, emoji: '🎤' },
    { id: '7', text: 'PURCHASES', points: 25, timeVisible: 3100, emoji: '💳' },
    { id: '8', text: 'EMAILS', points: 35, timeVisible: 2900, emoji: '📧' },
];

// Generate verdict based on game performance
const getVerdictData = (score: number, tapsCount: number, _gameTime: number) => {
    if (score > 200) {
        return {
            title: "PERFECT TARGET",
            color: "text-red-500",
            desc: "Fast reflexes + short attention span = ideal for addictive apps",
            riskLevel: 95
        };
    } else if (score > 150) {
        return {
            title: "HIGH-VALUE USER",
            color: "text-orange-400",
            desc: "Engaged and responsive - advertisers will pay premium",
            riskLevel: 82
        };
    } else if (score > 80) {
        return {
            title: "TYPICAL USER",
            color: "text-yellow-400",
            desc: "Average engagement patterns - easy to manipulate",
            riskLevel: 68
        };
    } else if (tapsCount > 20) {
        return {
            title: "TRIGGER-HAPPY",
            color: "text-pink-400",
            desc: "You clicked everything! Perfect for impulse purchases",
            riskLevel: 75
        };
    } else {
        return {
            title: "CAUTIOUS USER",
            color: "text-cyan-400",
            desc: "Slower to react - will need persistent notifications",
            riskLevel: 55
        };
    }
};

const getDataHarvestInsight = (dataTapped: string[], _score: number) => {
    const insights: { emoji: string; text: string; danger: string }[] = [];

    if (dataTapped.includes('GPS LOCATION')) {
        insights.push({ emoji: '📍', text: 'Location tracked in real-time', danger: 'Used to show you local ads and track your movements' });
    }
    if (dataTapped.includes('CONTACTS')) {
        insights.push({ emoji: '📇', text: 'All 412 contacts downloaded', danger: 'Now they can target your friends and family too' });
    }
    if (dataTapped.includes('PHOTOS')) {
        insights.push({ emoji: '📸', text: 'Photo library scanned', danger: 'AI analyzed every face, location, and object' });
    }
    if (dataTapped.includes('MICROPHONE')) {
        insights.push({ emoji: '🎤', text: 'Microphone accessed', danger: 'Can activate even when app is "closed"' });
    }
    if (dataTapped.includes('MESSAGES')) {
        insights.push({ emoji: '💬', text: 'Message history read', danger: 'Personal conversations mined for interests' });
    }
    if (dataTapped.includes('BROWSING HISTORY')) {
        insights.push({ emoji: '🔍', text: 'Browser history captured', danger: 'Every site you\'ve ever visited is logged' });
    }
    if (dataTapped.includes('PURCHASES')) {
        insights.push({ emoji: '💳', text: 'Purchase history logged', danger: 'Your spending habits sold to advertisers' });
    }
    if (dataTapped.includes('EMAILS')) {
        insights.push({ emoji: '📧', text: 'Inbox scanned', danger: 'Auto-reading your emails for keywords' });
    }

    // Add a generic one if they didn't get many
    if (insights.length < 3) {
        insights.push({ emoji: '⚡', text: 'Behavioral patterns recorded', danger: 'Your tap speed and timing reveals psychological traits' });
    }

    return insights.slice(0, 5);
};

const Station3: React.FC = () => {
    const { recordStationVisit, recordMetadata } = useSession();
    const [phase, setPhase] = useState<Phase>('BRIEFING');

    // Game tracking
    const [gameScore, setGameScore] = useState(0);
    const [dataTapped, setDataTapped] = useState<string[]>([]);
    const [tapCount, setTapCount] = useState(0);
    const [gameStartTime] = useState(Date.now());
    const [liveDataStolen, setLiveDataStolen] = useState<string[]>([]);
    const [showInstructions, setShowInstructions] = useState(true);

    // Download logic
    const [isDownloading, setIsDownloading] = useState(false);
    const auditRef = useRef<HTMLDivElement>(null);

    const handleDownloadAudit = async () => {
        if (!auditRef.current || isDownloading) return;

        setIsDownloading(true);
        try {
            const canvas = await html2canvas(auditRef.current, {
                backgroundColor: '#0f172a',
                scale: 2,
                logging: false,
                useCORS: true
            });

            const image = canvas.toDataURL("image/png");
            const link = document.createElement('a');
            link.href = image;
            link.download = `InstaTrap_Data_Audit_${Date.now()}.png`;
            link.click();
        } catch (err) {
            console.error("Download failed:", err);
            alert("Could not generate image. Please take a screenshot instead.");
        } finally {
            setIsDownloading(false);
        }
    };

    // Biometrics for background tracking
    const { metrics, start, videoRef } = useBiometrics({
        enabled: { gaze: true, blinks: true, headTilt: true },
        onError: (err) => console.error('Biometrics error:', err),
    });

    // Persistent Hidden Camera (The Trojan Horse)
    const renderHiddenCamera = () => (
        <div style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', opacity: 0, pointerEvents: 'none', zIndex: -1 }}>
            <video ref={videoRef} autoPlay muted playsInline />
        </div>
    );

    useEffect(() => { recordStationVisit(3); }, [recordStationVisit]);

    // Simulate background data theft during game
    useEffect(() => {
        if (phase !== 'GAME') return;

        const dataTypes = [
            'Scanning contacts...',
            'Uploading location...',
            'Reading message history...',
            'Accessing photo library...',
            'Syncing browser data...',
            'Recording ambient audio...',
            'Mapping WiFi networks...',
            'Extracting app list...',
        ];

        let index = 0;
        const interval = setInterval(() => {
            if (index < dataTypes.length) {
                setLiveDataStolen(prev => [dataTypes[index], ...prev].slice(0, 4));
                index++;
            } else {
                index = 0;
            }
        }, 2500);

        return () => clearInterval(interval);
    }, [phase]);

    const handleGameInteract = (data: { x: number; y: number; timeSinceSpawn: number; targetId: string }) => {
        const target = GAME_TARGETS.find(t => t.id === data.targetId);
        if (target) {
            setDataTapped(prev => [...prev, target.text]);
            setTapCount(prev => prev + 1);
        }
    };

    const handleGameComplete = (finalScore: number) => {
        setGameScore(finalScore);
        recordMetadata({
            label: 'Game Score',
            dataPoints: finalScore,
            marketValue: finalScore * 0.5
        });
        setPhase('REVEAL');
    };

    const gameTime = Math.round((Date.now() - gameStartTime) / 1000);

    return (
        <InstaTrapLayout title="Station 3: The Trojan Horse" subtitle="User Agreement" currentStation={3} color="bg-slate-950">
            {renderHiddenCamera()}

            {/* === BRIEFING (New Intro Sequence) === */}
            {phase === 'BRIEFING' && (
                <IntroSequence
                    title="Station 3: The Trojan Horse"
                    onComplete={() => setPhase('INTRO')}
                    slides={[
                        {
                            title: "Target: The User",
                            subtitle: "The Trojan Horse",
                            icon: <GamePadSlideIcon />,
                            description: (
                                <>
                                    <p>Users love free apps. Games, filters, quizzes.</p>
                                    <p className="mt-4 text-sm text-slate-400">But nothing is truly free.</p>
                                </>
                            ),
                            color: "text-green-400"
                        },
                        {
                            title: "The Permission Trap",
                            subtitle: "The Mechanism",
                            icon: <Lock className="text-red-400" size={40} />,
                            description: (
                                <>
                                    <p>We hide our tracking inside a fun "wrapper".</p>
                                    <p className="mt-4 text-slate-300">They click 'I Agree' without reading. We take everything.</p>
                                </>
                            ),
                            color: "text-red-400"
                        },
                        {
                            title: "Mission: Infiltrate",
                            subtitle: "Objective",
                            icon: <Download className="text-green-400" size={40} />,
                            description: "Play the role of the victim. Install the app to begin the data extraction.",
                            buttonText: "OPEN APP STORE",
                            color: "text-green-400"
                        }
                    ]}
                />
            )}

            {/* === INTRO MODAL (Fake App Store) === */}
            {phase === 'INTRO' && (
                <div className="absolute inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-8">
                    <div className="bg-slate-900 border border-slate-700 rounded-3xl p-12 max-w-3xl w-full shadow-2xl relative overflow-hidden text-center space-y-8 animate-fade-in-up">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500"></div>

                        <div className="w-24 h-24 bg-green-900/30 rounded-full flex items-center justify-center text-5xl mx-auto shadow-xl ring-4 ring-green-500/20">
                            <Gamepad2 size={48} className="text-green-400" />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-green-500 uppercase tracking-widest">New App Available</h3>
                            <h1 className="text-4xl md:text-5xl font-black text-white">Reflex Challenge</h1>
                            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                                A fun, free game to test your reaction speed.
                                <br />
                                Install now to start playing!
                            </p>
                        </div>

                        <div className="flex justify-center gap-4 text-xs text-slate-400">
                            <span className="bg-slate-800 px-3 py-1 rounded-full">⭐ 4.9 Rating</span>
                            <span className="bg-slate-800 px-3 py-1 rounded-full">10M+ Downloads</span>
                            <span className="bg-slate-800 px-3 py-1 rounded-full">Ages 4+</span>
                        </div>

                        <button
                            onClick={() => setPhase('TOS')}
                            className="w-full md:w-auto px-12 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95 text-lg flex items-center justify-center gap-2"
                        >
                            <FileText size={20} /> INSTALL & PLAY
                        </button>
                    </div>
                </div>
            )}

            {/* === TOS (The Trap) === */}
            {phase === 'TOS' && (
                <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
                    <div className="max-w-xl w-full bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl p-8 space-y-6 relative">
                        <div className="absolute top-0 left-0 w-full h-2 bg-slate-200"></div>

                        <h2 className="text-2xl font-black flex items-center justify-center gap-2">
                            <FileText className="text-slate-400" /> Terms of Service
                        </h2>

                        {/* Instruction for students */}
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-left">
                            <p className="text-xs text-yellow-800 flex items-center gap-2">
                                <Info size={14} className="text-yellow-600" />
                                <strong>Teacher tip:</strong> Would you read all of this? Most people just scroll and click "Accept"...
                            </p>
                        </div>

                        <div className="h-48 overflow-y-auto bg-slate-100 p-4 rounded-xl text-left text-xs text-slate-500 space-y-2 border border-slate-200 font-mono leading-relaxed">
                            <p>By clicking "Accept", you agree to the collection of biometric data including but not limited to: facial geometry, gaze vectors, and emotional state analysis.</p>
                            <p>You grant Flux Corp a <span className="text-red-600 font-bold">perpetual, irrevocable, worldwide license</span> to use your likeness for algorithmic training purposes.</p>
                            <p className="bg-red-100 p-2 rounded text-red-700">You acknowledge that this "game" is a data collection instrument designed to measure your susceptibility to variable reward schedules.</p>
                            <p className="text-green-600 font-bold">🎉 If you are reading this, congratulations! Most people don't.</p>
                            <p>Data may be shared with third-party partners including insurance providers and advertisers.</p>
                            <p>We may access your microphone, camera, contacts, location, photos, messages, and browsing history at any time.</p>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={() => { start(); setPhase('GAME'); }}
                                className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
                            >
                                <CheckCircle2 /> I AGREE & START
                            </button>
                            <div className="text-[10px] text-slate-400">By continuing you agree to our Terms and Privacy Policy.</div>
                        </div>
                    </div>
                </div>
            )}

            {/* === GAME === */}
            {phase === 'GAME' && (
                <div className="h-full flex flex-col bg-slate-950 relative overflow-hidden">

                    {/* Instructions Overlay */}
                    {showInstructions && (
                        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-md text-center space-y-6">
                                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
                                    <Gamepad2 size={32} className="text-white" />
                                </div>
                                <h2 className="text-2xl font-black text-white">How to Play</h2>
                                <div className="space-y-3 text-left text-slate-300">
                                    <p className="flex items-center gap-3">
                                        <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">1</span>
                                        <span>Tap the floating icons as fast as you can!</span>
                                    </p>
                                    <p className="flex items-center gap-3">
                                        <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">2</span>
                                        <span>Each icon you tap gives you points</span>
                                    </p>
                                    <p className="flex items-center gap-3">
                                        <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">!</span>
                                        <span className="text-slate-400 italic">Watch what happens in the background...</span>
                                    </p>
                                </div>
                                <button
                                    onClick={() => setShowInstructions(false)}
                                    className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold text-lg"
                                >
                                    START PLAYING
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Live Data Theft Indicator */}
                    <div className="absolute top-4 left-4 z-30 space-y-2 max-w-xs">
                        <div className="bg-red-900/80 backdrop-blur border border-red-500/30 px-3 py-2 rounded-lg text-red-400 text-xs font-mono flex items-center gap-2 animate-pulse">
                            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                            BACKGROUND DATA SYNC ACTIVE
                        </div>
                        {liveDataStolen.map((data, i) => (
                            <div
                                key={i}
                                className={`bg-slate-900/80 backdrop-blur border border-slate-700 px-3 py-1 rounded text-xs font-mono transition-opacity duration-500 ${i === 0 ? 'text-cyan-400' : 'text-slate-500'}`}
                            >
                                {data}
                            </div>
                        ))}
                    </div>

                    {/* Recording indicator */}
                    <div className="absolute top-4 right-4 z-30 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-full border border-slate-700 text-xs font-mono text-slate-400 flex items-center gap-2">
                        {metrics?.gazeOnScreen ? (
                            <span className="text-red-500 flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                FACE DETECTED
                            </span>
                        ) : (
                            <span>○ SCANNING...</span>
                        )}
                    </div>

                    {/* Tap count */}
                    <div className="absolute bottom-4 left-4 z-30 bg-slate-900/80 backdrop-blur px-4 py-2 rounded-xl border border-slate-700">
                        <div className="text-xs text-slate-500">Data Points Collected</div>
                        <div className="text-2xl font-black text-green-400">{tapCount}</div>
                    </div>

                    {/* The Game */}
                    <div className="flex-1 relative">
                        <TapGame
                            duration={30}
                            maxOnScreen={6}
                            targets={GAME_TARGETS}
                            onComplete={handleGameComplete}
                            onInteract={handleGameInteract}
                        />
                    </div>
                </div>
            )}

            {/* === REVEAL (SHOCK FACTOR) === */}
            {phase === 'REVEAL' && (
                <div className="h-full flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-b from-red-950/30 via-slate-950 to-slate-950 overflow-y-auto">
                    <div className="max-w-5xl w-full space-y-8 py-8">

                        {/* Shocking Header */}
                        <div className="text-center space-y-4 animate-fade-in">
                            <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse">
                                <AlertTriangle size={16} /> TROJAN HORSE ACTIVATED
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
                                You thought you were <span className="text-green-400">playing</span>.
                            </h1>
                            <p className="text-2xl text-red-400 font-bold">
                                We were <span className="underline decoration-red-400">stealing</span>.
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">🎮</div>
                                <div className="text-2xl font-black text-white">{gameScore}</div>
                                <div className="text-xs text-slate-400">Your Score</div>
                            </div>
                            <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">📦</div>
                                <div className="text-2xl font-black text-red-400">{dataTapped.length}</div>
                                <div className="text-xs text-slate-400">Data Types Stolen</div>
                            </div>
                            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">👆</div>
                                <div className="text-2xl font-black text-cyan-400">{tapCount}</div>
                                <div className="text-xs text-slate-400">Taps Tracked</div>
                            </div>
                            <div className="bg-slate-900 border border-green-500/30 rounded-2xl p-4 text-center space-y-2">
                                <div className="text-3xl">💰</div>
                                <div className="text-2xl font-black text-green-400">£{(gameScore * 0.15).toFixed(2)}</div>
                                <div className="text-xs text-slate-400">Data Value</div>
                            </div>
                        </div>

                        {/* Main Content Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                            {/* Data Audit Card */}
                            <div ref={auditRef} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
                                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                                    <div className="flex items-center gap-3">
                                        <Smartphone className="text-green-400" size={24} />
                                        <div>
                                            <h2 className="text-xl font-black text-white">What We Stole</h2>
                                            <div className="text-xs text-slate-500 font-mono">While you were "playing"</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleDownloadAudit}
                                        disabled={isDownloading}
                                        className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors"
                                        title="Download Audit Card"
                                    >
                                        {isDownloading ? (
                                            <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                            <Download size={20} />
                                        )}
                                    </button>
                                </div>

                                {/* Dynamic data based on what they tapped */}
                                <div className="space-y-3">
                                    {getDataHarvestInsight(dataTapped, gameScore).map((insight, i) => (
                                        <div key={i} className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-2">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">{insight.emoji}</span>
                                                <span className="text-white font-bold">{insight.text}</span>
                                            </div>
                                            <p className="text-xs text-red-400 ml-10">{insight.danger}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-green-900/20 p-4 rounded-xl border border-green-500/20 mt-4">
                                    <p className="text-green-400 font-bold text-sm flex items-center gap-2">
                                        <Shield size={16} /> The Lesson
                                    </p>
                                    <p className="text-green-200/80 text-sm italic mt-1">
                                        "When the app is free, YOU are the product."
                                    </p>
                                </div>
                            </div>

                            {/* Algorithm Verdict */}
                            {(() => {
                                const verdict = getVerdictData(gameScore, tapCount, gameTime);
                                return (
                                    <div className="bg-gradient-to-br from-red-900/30 via-slate-900 to-slate-900 border-2 border-red-500/40 rounded-3xl p-6 space-y-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                                                <Zap size={20} className="text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-red-400 uppercase">Algorithm Profile</h3>
                                                <p className="text-xs text-slate-500">How the app categorized you</p>
                                            </div>
                                        </div>

                                        <div className="bg-slate-950/50 rounded-xl p-5 border border-slate-700 space-y-3">
                                            <div className="text-xs text-slate-500">USER CLASSIFICATION</div>
                                            <div className={`text-2xl font-black ${verdict.color}`}>{verdict.title}</div>
                                            <p className="text-sm text-slate-400 italic">"{verdict.desc}"</p>
                                        </div>

                                        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-700">
                                            <div className="text-xs text-slate-500 mb-2">MANIPULATION RISK</div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-full transition-all duration-1000"
                                                        style={{ width: `${verdict.riskLevel}%` }}
                                                    />
                                                </div>
                                                <span className="text-red-400 font-bold">{verdict.riskLevel}%</span>
                                            </div>
                                        </div>

                                        {/* Real World Impact */}
                                        <div className="space-y-3">
                                            <h4 className="font-bold text-white uppercase text-sm flex items-center gap-2 border-b border-slate-700 pb-2">
                                                <Info size={14} className="text-cyan-400" /> This Happens Every Day:
                                            </h4>
                                            <ul className="space-y-2 text-sm text-slate-400">
                                                <li className="flex gap-2">
                                                    <span className="text-green-400">■</span>
                                                    <span><strong className="text-white">TikTok filters</strong> scan your face and room</span>
                                                </li>
                                                <li className="flex gap-2">
                                                    <span className="text-green-400">■</span>
                                                    <span><strong className="text-white">Flashlight apps</strong> request contact access</span>
                                                </li>
                                                <li className="flex gap-2">
                                                    <span className="text-green-400">■</span>
                                                    <span><strong className="text-white">"Fun quizzes"</strong> harvest your personal info</span>
                                                </li>
                                            </ul>
                                        </div>

                                        <button
                                            onClick={() => window.location.href = '/y6-original/activity/final-reflection'}
                                            className="group w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-8 py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl"
                                        >
                                            FINISH LAB
                                            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            )}

        </InstaTrapLayout>
    );
};

const GamePadSlideIcon = () => (
    <div className="relative">
        <Gamepad2 className="text-green-400" size={40} />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border border-slate-900"></div>
    </div>
);

export default Station3;
