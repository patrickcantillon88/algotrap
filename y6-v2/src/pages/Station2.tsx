import React, { useState, useEffect } from 'react';
import { useBiometrics } from '../hooks/useBiometrics';
import { IntroSequence } from '../components/IntroSequence';
import { Power, Eye, Target, BarChart3, Pause, ChevronRight } from 'lucide-react';
import { useSession } from '../context/SessionContext';
import { InstaTrapLayout } from './activities/insta-trap/layout';

type Phase = 'INTRO' | 'CALIBRATION' | 'SURVEILLANCE' | 'ANALYSIS';

const Station2: React.FC = () => {
    const { recordStationVisit, recordEyeTracking } = useSession();
    const [phase, setPhase] = useState<Phase>('INTRO');

    // Game State
    const [focusScore, setFocusScore] = useState(100);
    const [sessionTime, setSessionTime] = useState(0);
    const [isWatching, setIsWatching] = useState(true);
    const [distractionCount, setDistractionCount] = useState(0);
    const [dataPoints, setDataPoints] = useState<string[]>([]);

    // Biometrics
    const { status, metrics, videoRef, start } = useBiometrics({
        enabled: { gaze: true, blinks: true, headTilt: true, fidget: true },
        onError: (err) => console.error('Biometrics error:', err),
    });

    useEffect(() => { recordStationVisit(2); }, [recordStationVisit]);

    // Surveillance Logic
    useEffect(() => {
        if (phase !== 'SURVEILLANCE') return;

        const timer = setInterval(() => {
            setSessionTime(prev => prev + 1);

            // Random "Data Extraction" log events - Increased frequency for UX
            if (Math.random() > 0.3) {
                const events = [
                    "Micro-expression detected", "Pupil dilation variance",
                    "Attention vector locked", "Dopamine response estimated",
                    "Identity correlation: 98%"
                ];
                setDataPoints(prev => [events[Math.floor(Math.random() * events.length)], ...prev].slice(0, 5));
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [phase]);

    useEffect(() => {
        if (phase !== 'SURVEILLANCE' || !metrics) return;

        const focused = metrics.gazeOnScreen;
        setIsWatching(focused);

        if (focused) {
            setFocusScore(prev => Math.min(100, prev + 0.5)); // Slower gain
        } else {
            setFocusScore(prev => Math.max(0, prev - 2)); // Faster penalty
            if (focusScore > 0) {
                // Audio feedback queue could go here
            }
            // Debounce distraction count to avoid noise
            if (Math.random() > 0.8) setDistractionCount(prev => prev + 1);
        }

    }, [metrics, phase, focusScore]);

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
                <div className="h-full flex flex-col bg-black relative overflow-hidden">
                    {/* HUD Header */}
                    <div className="absolute top-0 left-0 w-full p-4 z-20 flex justify-between items-start bg-gradient-to-b from-black/80 to-transparent">
                        <div className="flex gap-4">
                            <div className="bg-red-900/40 backdrop-blur border border-red-500/30 px-3 py-1 rounded text-red-500 font-mono text-xs flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> REC
                            </div>
                            <div className={`backdrop-blur border px-3 py-1 rounded font-mono text-xs flex items-center gap-2 transition-colors duration-300 ${isWatching ? 'bg-green-900/40 border-green-500/30 text-green-400' : 'bg-red-900/40 border-red-500/30 text-red-400'}`}>
                                <Target size={10} /> {isWatching ? 'TARGET LOCKED' : 'SIGNAL WEAK'}
                            </div>
                            <div className="bg-slate-900/40 backdrop-blur border border-slate-700 px-3 py-1 rounded text-cyan-400 font-mono text-xs">
                                {Math.floor(sessionTime / 60)}:{String(sessionTime % 60).padStart(2, '0')}
                            </div>
                        </div>
                        <div className="text-right mt-8 mr-28">
                            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Attention Score</div>
                            <div className={`text-2xl font-black font-mono ${focusScore > 50 ? 'text-green-500' : 'text-red-500'}`}>{Math.round(focusScore)}%</div>
                        </div>
                    </div>

                    {/* Distraction Alert Overlay */}
                    {!isWatching && (
                        <div className="absolute inset-0 z-30 pointer-events-none flex flex-col items-center justify-center bg-red-900/20 animate-pulse">
                            <div className="text-red-500 font-black text-6xl uppercase tracking-tighter opacity-50">Attention</div>
                            <div className="text-red-500 font-black text-4xl uppercase tracking-widest opacity-50">Dropping</div>
                        </div>
                    )}

                    {/* HUD Footer (Data Stream) */}
                    <div className="absolute bottom-0 left-0 w-full p-4 z-20 bg-gradient-to-t from-black/90 to-transparent flex items-end justify-between">
                        <div className="w-64 space-y-1 font-mono text-[10px]">
                            {dataPoints.map((point, i) => (
                                <div key={i} className={`truncate ${i === 0 ? 'text-cyan-400' : 'text-slate-600'}`}>
                                    {`> ${point}`}
                                </div>
                            ))}
                        </div>
                        <button onClick={finishSurveillance} className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-bold text-xs flex items-center gap-2 transition-all">
                            <Pause size={14} /> STOP EXTRACTION
                        </button>
                    </div>

                    {/* Main Content (The "Bait") */}
                    <div className="flex-1 flex items-center justify-center relative">
                        {/* Fake Content Layer */}
                        <div className="max-w-sm w-full aspect-[9/16] bg-slate-900 rounded-lg overflow-hidden relative shadow-2xl opacity-80 scale-90 md:scale-100">
                            <img src="/assets/spy/viral_video.png" alt="Content" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-white font-bold text-lg">Top 10 Satellite Fails 🛰️</h3>
                                <p className="text-slate-300 text-xs">Wait for the ending! 😂</p>
                            </div>
                        </div>

                        {/* Scanner Overlay Layer */}
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[500px] border-2 border-cyan-500/20 rounded-lg">
                                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-500"></div>
                                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-500"></div>
                                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-cyan-500"></div>
                                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>
                                <div className="w-full h-0.5 bg-cyan-500/50 absolute top-10 animate-scan"></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* === ANALYSIS (RESULTS) === */}
            {phase === 'ANALYSIS' && (
                <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-950">
                    <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Report Card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-2xl">
                            <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                                <BarChart3 className="text-cyan-400" size={32} />
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase">Data Extracted</h2>
                                    <div className="text-xs text-slate-500 font-mono">SESSION ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                    <div className="text-[10px] text-slate-500 uppercase font-bold">Duration</div>
                                    <div className="text-xl font-mono text-white">{sessionTime}s</div>
                                </div>
                                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                    <div className="text-[10px] text-slate-500 uppercase font-bold">Lapses</div>
                                    <div className="text-xl font-mono text-red-400">{distractionCount}</div>
                                </div>
                            </div>

                            <div className="bg-cyan-900/20 border border-cyan-500/20 p-4 rounded-xl">
                                <div className="text-xs text-cyan-400 font-bold uppercase mb-2">Algorithm Note</div>
                                <p className="text-sm text-cyan-200/80 leading-relaxed italic">
                                    "Subject showed consistent engagement with high-dopamine content. Micro-movements indicate susceptibility to infinite scroll mechanics."
                                </p>
                            </div>

                            {/* Slide 16 Summary Logic */}
                            <div className="border-t border-slate-800 pt-4 flex justify-between items-center">
                                <span className="text-xs uppercase font-bold text-slate-500">Value Per Session</span>
                                <span className="text-xl font-black text-white">~£30.00</span>
                            </div>
                        </div>

                        {/* Reflection / Next Step */}
                        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center space-y-6">
                            <h3 className="text-xl font-black text-white">Wait, that wasn't Jamie.</h3>
                            <p className="text-slate-300 text-lg">
                                That was <span className="text-white font-bold underline decoration-cyan-500">YOU</span>.
                            </p>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                The algorithm you built doesn't care who it watches. It just sees data.
                                <br /><br />
                                If it felt invasive to you, imagine how 12-year-old Jamie feels every single day.
                            </p>

                            <button onClick={() => window.location.href = '/station-3'} className="bg-white text-slate-900 hover:bg-slate-200 px-8 py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 transition-all mt-4">
                                CONTINUE TO FINAL REFLECTION <ChevronRight />
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </InstaTrapLayout>
    );
};

export default Station2;
