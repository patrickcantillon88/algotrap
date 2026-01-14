import React, { useState, useEffect } from 'react';
import { useBiometrics } from '../hooks/useBiometrics';
import { IntroSequence } from '../components/IntroSequence';
import { Scan, Shield, User, ChevronRight, Fingerprint } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { InstaTrapLayout } from './activities/insta-trap/layout';

type Phase = 'INTRO' | 'SCANNING' | 'FEED' | 'ANALYSIS';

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

            {/* === FEED PHASE === */}
            {phase === 'FEED' && (
                <div className="h-full flex flex-col items-center justify-center p-4 bg-black relative">
                    <div className="absolute top-4 right-4 z-50 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full"></div> REC
                    </div>

                    {/* Simulated Feed */}
                    <div className="w-full max-w-sm h-[80vh] bg-slate-900 rounded-2xl overflow-hidden relative border-4 border-slate-800 shadow-2xl">
                        {/* Feed Header */}
                        <div className="absolute top-0 w-full p-4 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between text-white">
                            <span className="font-bold">For You</span>
                            <Scan size={20} className="text-white/50" />
                        </div>

                        {/* Content */}
                        <div className="h-full overflow-y-auto snap-y snap-mandatory scrollbar-hide">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="h-full w-full bg-slate-800 snap-start relative flex items-center justify-center border-b border-slate-700">
                                    <div className="text-center opacity-50">
                                        <div className="text-6xl mb-4">{['🎵', '😂', '🐶'][i - 1]}</div>
                                        <div className="font-bold text-slate-500">Video Content_0{i}</div>
                                    </div>
                                    {/* Tracking Overlay */}
                                    {metrics?.gazeOnScreen && (
                                        <div className="absolute top-1/2 left-1/2 w-4 h-4 border-2 border-green-500 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50"></div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Overlay Data Extraction */}
                        <div className="absolute bottom-20 left-4 text-xs font-mono text-green-400 space-y-1 bg-black/50 p-2 rounded backdrop-blur-sm pointer-events-none">
                            <div>Gaze Vector: {metrics?.gazeOnScreen ? 'LOCKED' : 'SEARCHING'}...</div>
                            <div>Emotion: {metrics?.blinksPerMinute && metrics.blinksPerMinute > 15 ? 'ENGAGED' : 'PASSIVE'}</div>
                            <div>Profile Building: {Math.floor(Math.random() * 100)}%</div>
                        </div>

                        {/* Continue Button */}
                        <div className="absolute bottom-8 w-full flex justify-center z-20">
                            <button onClick={finishFeed} className="bg-white text-black px-6 py-2 rounded-full font-bold shadow-lg hover:bg-slate-200">
                                Stop Scrolling
                            </button>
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
                                onClick={() => window.location.href = '/station-2'}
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
