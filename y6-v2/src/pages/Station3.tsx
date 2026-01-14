import React, { useState, useEffect, useRef } from 'react';
import { useBiometrics } from '../hooks/useBiometrics';
import { IntroSequence } from '../components/IntroSequence';
import { Gamepad2, FileText, CheckCircle2, AlertTriangle, ChevronRight, Lock, Download } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { InstaTrapLayout } from './activities/insta-trap/layout';
import { TapGame } from '../components/games/TapGame';
import html2canvas from 'html2canvas';

type Phase = 'BRIEFING' | 'INTRO' | 'TOS' | 'GAME' | 'REVEAL';

// Game Configuration
const GAME_TARGETS = [
    { id: '1', text: 'GPS LOCATION', points: 10, timeVisible: 3500 },
    { id: '2', text: 'CONTACTS', points: 20, timeVisible: 3000 },
    { id: '3', text: 'PHOTOS', points: 50, timeVisible: 2500 },
    { id: '4', text: 'MESSAGES', points: 30, timeVisible: 2700 },
    { id: '5', text: 'BROWSING HISTORY', points: 40, timeVisible: 2800 },
    { id: '6', text: 'MICROPHONE', points: 60, timeVisible: 2400 },
    { id: '7', text: 'PURCHASES', points: 25, timeVisible: 3100 },
    { id: '8', text: 'EMAILS', points: 35, timeVisible: 2900 },
];

const Station3: React.FC = () => {
    const { recordStationVisit, recordMetadata } = useSession();
    const [phase, setPhase] = useState<Phase>('BRIEFING');

    // Download logic
    const [isDownloading, setIsDownloading] = useState(false);
    const auditRef = useRef<HTMLDivElement>(null);

    const handleDownloadAudit = async () => {
        if (!auditRef.current || isDownloading) return;

        setIsDownloading(true);
        try {
            const canvas = await html2canvas(auditRef.current, {
                backgroundColor: '#0f172a', // Match slate-950/900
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
            alert("Could not generate image. Please take a screenshot of this card instead.");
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

    // Game State (score now handled internally by TapGame)

    useEffect(() => { recordStationVisit(3); }, [recordStationVisit]);

    const handleGameComplete = (finalScore: number) => {
        recordMetadata({
            label: 'Game Score',
            dataPoints: finalScore,
            marketValue: finalScore * 0.5
        });
        setPhase('REVEAL');
    };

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

                        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 text-xs text-slate-500 max-w-md mx-auto">
                            Contains in-app purchases. Ages 4+.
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

                        <div className="h-48 overflow-y-auto bg-slate-100 p-4 rounded-xl text-left text-xs text-slate-500 space-y-2 border border-slate-200 font-mono leading-relaxed">
                            <p>By clicking "Accept", you agree to the collection of biometric data including but not limited to: facial geometry, gaze vectors, and emotional state analysis.</p>
                            <p>You grant Flux Corp a perpetual, irrevocable, worldwide license to use your likeness for algorithmic training purposes.</p>
                            <p>You acknowledge that this "game" is a data collection instrument designed to measure your susceptibility to variable reward schedules.</p>
                            <p>If you are reading this, congratulations. Most people don't.</p>
                            <p>Data may be shared with third-party partners including insurance providers and advertisers.</p>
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
                <div className="h-full flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">
                    <TapGame
                        duration={30}
                        maxOnScreen={6}
                        targets={GAME_TARGETS}
                        onComplete={handleGameComplete}
                        onInteract={(data) => console.log('Interact', data)}
                    />
                    <div className="absolute top-4 right-4 bg-slate-900/80 px-4 py-2 rounded-full border border-slate-700 text-xs font-mono text-slate-400">
                        {metrics?.gazeOnScreen ? <span className="text-red-500 animate-pulse">● RECORDING FACE</span> : <span>○ WAITING FOR FACE</span>}
                    </div>
                </div>
            )}

            {/* === REVEAL === */}
            {phase === 'REVEAL' && (
                <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-950">
                    <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Data Audit List */}
                        <div ref={auditRef} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden flex flex-col h-[600px]">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-6 shrink-0">
                                <div className="flex items-center gap-4">
                                    <FileText size={32} className="text-green-400" />
                                    <div>
                                        <h2 className="text-2xl font-black text-white uppercase">Data Audit</h2>
                                        <div className="text-xs text-slate-500 font-mono">LOG FILE: #TRN-8821</div>
                                    </div>
                                </div>
                                <button
                                    onClick={handleDownloadAudit}
                                    disabled={isDownloading}
                                    className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors group relative"
                                    title="Download Audit Card"
                                >
                                    {isDownloading ? (
                                        <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <Download size={20} />
                                            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                                Download Card
                                            </span>
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto space-y-2 font-mono text-xs pr-2">
                                {[
                                    { k: "DEVICE_ID", v: "AF-9921-X", c: "text-slate-400" },
                                    { k: "GPS_COORDS", v: "51.5074° N, 0.1278° W", c: "text-green-400" },
                                    { k: "CONTACTS_SYNC", v: "412 ENTRIES", c: "text-red-400" },
                                    { k: "PHOTO_LIB", v: "ACCESS GRANTED", c: "text-red-400" },
                                    { k: "MIC_STATUS", v: "ALWAYS_LISTENING", c: "text-red-400 animate-pulse" },
                                    { k: "BATTERY", v: "78%", c: "text-slate-400" },
                                    { k: "WIFI_SSID", v: "School_Guest", c: "text-slate-400" },
                                    { k: "BROWSER_HIST", v: "UPLOADING...", c: "text-yellow-400" },
                                    { k: "RELATIONSHIP", v: "SINGLE", c: "text-slate-400" },
                                    { k: "INCOME_BRACKET", v: "LOW-MID", c: "text-slate-400" },
                                    { k: "POLITICAL_LEAN", v: "UNDETERMINED", c: "text-slate-400" },
                                    { k: "RISK_PROFILE", v: "HIGH", c: "text-red-400" },
                                    { k: "SLEEP_CYCLE", v: "IRREGULAR", c: "text-slate-400" },
                                    { k: "LAST_PURCHASE", v: "UNKNOWN", c: "text-slate-400" },
                                    { k: "KEYSTROKES", v: "LOGGED", c: "text-red-400" }
                                ].map((item, i) => (
                                    <div key={i} className="flex justify-between border-b border-slate-800/50 pb-1">
                                        <span className="text-slate-500">{item.k}</span>
                                        <span className={item.c}>{item.v}</span>
                                    </div>
                                ))}
                                <div className="text-center pt-4 text-slate-600 italic">
                                    -- END OF PREVIEW --
                                </div>
                            </div>

                            <div className="bg-green-900/20 p-4 rounded-xl border border-green-500/20 shrink-0">
                                <p className="text-green-400 font-bold text-xs uppercase mb-1">Lesson: The Price of Free</p>
                                <p className="text-green-200/80 text-sm italic">
                                    "When the app is free, YOU are the product."
                                </p>
                            </div>
                        </div>

                        {/* The Twist / Societal Impact */}
                        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center space-y-6">
                            <h3 className="text-xl font-black text-white flex items-center gap-2">
                                <AlertTriangle className="text-red-500" />
                                The Trojan Horse
                            </h3>
                            <p className="text-slate-300 text-lg leading-relaxed">
                                You thought you were playing a game. But the game was just a distraction while we stole your digital life.
                            </p>

                            <div className="space-y-4">
                                <h4 className="font-bold text-white uppercase text-sm border-b border-slate-700 pb-2">Where this happens in real life:</h4>
                                <ul className="space-y-3 text-sm text-slate-400">
                                    <li className="flex gap-2">
                                        <span className="text-green-400">■</span>
                                        <span><strong>Shopping:</strong> Dynamic pricing changes based on your battery level and location.</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-green-400">■</span>
                                        <span><strong>Insurance:</strong> Rates calculated by tracking your daily habits.</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-green-400">■</span>
                                        <span><strong>Jobs:</strong> AI rejecting resumes before a human ever sees them.</span>
                                    </li>
                                </ul>
                            </div>

                            <button onClick={() => window.location.href = '/activity/final-reflection'} className="bg-white text-slate-900 hover:bg-slate-200 px-8 py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 transition-all mt-4 shadow-xl">
                                FINISH LAB <ChevronRight />
                            </button>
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
