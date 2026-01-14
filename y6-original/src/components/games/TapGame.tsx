"use client"

import { useState, useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

export interface TapTarget {
    id: string;
    text: string;
    points: number;
    timeVisible: number;
}

interface TapGameProps {
    targets: TapTarget[];
    duration: number;
    maxOnScreen: number;
    onComplete: (score: number, stars: 0 | 1 | 2 | 3) => void;
    onInteract?: (data: { x: number; y: number; timeSinceSpawn: number; targetId: string }) => void;
}

interface ActiveTarget {
    id: string;
    target: TapTarget;
    x: number;
    y: number;
    appearedAt: number;
}

export function TapGame({ targets, duration, maxOnScreen, onComplete, onInteract }: TapGameProps) {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(duration);
    const [activeTargets, setActiveTargets] = useState<ActiveTarget[]>([]);
    const targetIdRef = useRef(0);
    const targetsRef = useRef(targets);

    // Keep targets ref updated
    useEffect(() => {
        targetsRef.current = targets;
    }, [targets]);

    // Spawn targets at intervals
    useEffect(() => {
        if (timeLeft <= 0) return;

        const spawnInterval = setInterval(() => {
            setActiveTargets((prev) => {
                if (prev.length >= maxOnScreen) return prev;

                const availableTargets = targetsRef.current;
                if (availableTargets.length === 0) return prev;

                const target = availableTargets[Math.floor(Math.random() * availableTargets.length)];
                return [...prev, {
                    id: `t-${targetIdRef.current++}`,
                    target,
                    x: Math.random() * 70 + 15,
                    y: Math.random() * 60 + 20,
                    appearedAt: Date.now()
                }];
            });
        }, 800);

        return () => clearInterval(spawnInterval);
    }, [timeLeft, maxOnScreen]);

    useEffect(() => {
        // Disabled expiration logic per user request: items stay until clicked.
        // const cleanup = setInterval(() => {
        //     const now = Date.now();
        //     setActiveTargets((prev) => prev.filter((at) => {
        //         const expired = now - at.appearedAt > at.target.timeVisible;
        //         if (expired && at.target.points > 0) setScore(s => Math.max(0, s - 5));
        //         return !expired;
        //     }));
        // }, 100);
        // return () => clearInterval(cleanup);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (timeLeft === 0) {
            const stars: 0 | 1 | 2 | 3 = score >= 150 ? 3 : score >= 80 ? 2 : score >= 40 ? 1 : 0;
            onComplete(Math.max(0, score), stars);
        }
    }, [timeLeft, score, onComplete]);

    const handleTap = (at: ActiveTarget) => {
        if (onInteract) {
            onInteract({
                x: at.x,
                y: at.y,
                timeSinceSpawn: Date.now() - at.appearedAt,
                targetId: at.target.id
            });
        }
        setActiveTargets((prev) => prev.filter((t) => t.id !== at.id));
        setScore((prev) => prev + at.target.points);
    };

    return (
        <div className="flex flex-col gap-8 w-full h-[500px] relative">
            <div className="flex justify-between items-center z-50 bg-black/50 backdrop-blur-md p-4 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Signal Clarity</span>
                    <span className="font-mono font-bold text-cyan-400">{score}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Signal Window</span>
                    <span className={cn("font-mono font-bold", timeLeft < 10 ? "text-red-400 animate-pulse" : "text-white")}>{timeLeft}s</span>
                </div>
            </div>

            <div className="flex-1 relative overflow-hidden bg-white/[0.01] rounded-3xl border border-white/[0.03]">
                {activeTargets.map((at) => (
                    <button
                        key={at.id}
                        onClick={() => handleTap(at)}
                        className={cn(
                            "absolute px-6 py-3 rounded-full border font-black uppercase tracking-widest text-xs transition-all animate-in zoom-in duration-200",
                            at.target.points > 0 ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" : "bg-red-500/20 border-red-500/50 text-red-500 opacity-50"
                        )}
                        style={{ left: `${at.x}%`, top: `${at.y}%`, transform: 'translate(-50%, -50%)' }}
                    >
                        {at.target.text}
                    </button>
                ))}
            </div>

            <div className="text-center text-[10px] font-bold text-zinc-600 uppercase tracking-[0.3em]">
                Stabilize the signal stream. Intercept security pulses.
            </div>
        </div>
    );
}
