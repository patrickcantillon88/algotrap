import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, AlertTriangle, Terminal, Cpu, Building2 } from 'lucide-react';
import { saveProgress } from '../../services/storageService';
import { useSession } from '../../context/SessionContext';
import KnowledgeCheck from '../../components/shared/KnowledgeCheck';

// --- DATA ---
const VIDEOS = [
    { id: 1, title: "Prank Wars 2024", category: "Pranks", color: "bg-red-500" },
    { id: 2, title: "Cute Kittens", category: "Animals", color: "bg-green-500" },
    { id: 3, title: "Math Tricks", category: "Education", color: "bg-blue-500" },
    { id: 4, title: "Epic Fails", category: "Entertainment", color: "bg-red-500" },
    { id: 5, title: "Space Facts", category: "Science", color: "bg-purple-500" },
    { id: 6, title: "Skateboarding", category: "Sports", color: "bg-orange-500" },
    { id: 7, title: "DIY Slime", category: "Hobbies", color: "bg-pink-500" },
    { id: 8, title: "Gaming Highlights", category: "Gaming", color: "bg-indigo-500" },
];

interface Node {
    id: number;
    videoIndex: number;
    connections: number[];
    x: number;
    y: number;
    isInfected?: boolean;
    isOrigin?: boolean;
}

const Activity1: React.FC = () => {
    const navigate = useNavigate();
    const { recordPipelineStep } = useSession();

    // State
    const [step, setStep] = useState<'ONBOARDING' | 'COLLECT' | 'REVEAL' | 'COMPARE'>('ONBOARDING');
    const [nodes, setNodes] = useState<Node[]>([]);

    // Narrative State
    const [systemLog, setSystemLog] = useState<string[]>([]);

    const containerRef = useRef<HTMLDivElement>(null);

    // --- GAME LOGIC ---

    const addLog = (msg: string) => {
        setSystemLog(prev => [...prev.slice(-4), `> ${msg}`]);
    };

    const handleVideoClick = (video: typeof VIDEOS[0]) => {
        if (nodes.length >= 5) return;

        // Random Position for User's Chaos Graph
        const width = containerRef.current?.clientWidth || 300;
        const height = containerRef.current?.clientHeight || 200;
        const padding = 40;
        const x = Math.random() * (width - padding * 2) + padding;
        const y = Math.random() * (height - padding * 2) + padding;

        const newId = Date.now();
        const connections = nodes.map(n => n.id);

        const newNode: Node = {
            id: newId,
            videoIndex: VIDEOS.indexOf(video),
            connections,
            x,
            y
        };
        setNodes(prev => [...prev, newNode]);
        addLog(`Input Received: ${video.category}`);
    };

    const handleStartJob = () => {
        setStep('COLLECT');
        addLog("SESSION STARTED: New User 'Jamie'");
        addLog("TASK: Build Interest Graph (5 points)");
    };

    const handleContinue = () => setStep('REVEAL');
    const handleCompare = () => setStep('COMPARE');
    const [showQuiz, setShowQuiz] = useState(false);

    const handleFinish = () => {
        setShowQuiz(true);
    };

    const handleQuizComplete = () => {
        recordPipelineStep('COLLECT');
        saveProgress({ activity1Complete: true });
        navigate('/activity/2');
    };

    // --- VIRUS SEQUENCER (FIXED RADIAL LAYOUT) ---
    useEffect(() => {
        if (step === 'COMPARE') {
            const width = containerRef.current?.clientWidth || 300;
            const height = containerRef.current?.clientHeight || 200;
            const center = { x: width / 2, y: height / 2 };
            const radius = 80;

            // 1. Setup Jamie's nodes in a perfect Ring/Pentagon
            const balancedIndices = [1, 2, 4, 5, 6]; // The "Good" videos
            const jamieNodesData: Node[] = balancedIndices.map((vIndex, i) => {
                const angle = (i / 5) * Math.PI * 2 - (Math.PI / 2); // Start at top
                return {
                    id: 100 + i,
                    videoIndex: vIndex,
                    connections: [100 + ((i + 1) % 5), 100 + ((i + 2) % 5)], // Ring connections
                    x: center.x + Math.cos(angle) * radius,
                    y: center.y + Math.sin(angle) * radius,
                    isInfected: false
                };
            });
            setNodes(jamieNodesData);
            addLog("System: Graph Balanced.");
            addLog("System: Profile 'Jamie' = MIXED INTERESTS.");

            // 2. Introduce Virus CENTERED after delay
            setTimeout(() => {
                addLog("⚠️ ALERT: HIGH ENGAGEMENT DETECTED");
                const virusId = 999;
                const virusNode: Node = {
                    id: virusId,
                    videoIndex: 0, // Prank
                    connections: jamieNodesData.map(n => n.id), // Hook into everyone
                    x: center.x,
                    y: center.y,
                    isOrigin: true,
                    isInfected: true
                };
                setNodes(prev => [...prev, virusNode]);

                // 3. Infection Loop (Visual only)
                let infectedCount = 0;
                const interval = setInterval(() => {
                    if (infectedCount >= 5) {
                        clearInterval(interval);
                        addLog("CRITICAL: PROFILE REWRITTEN -> 'PRANKSTER'");
                        return;
                    }
                    setNodes(prev => prev.map((n, idx) => {
                        if (prev[idx].id === 100 + infectedCount) return { ...n, isInfected: true };
                        return n;
                    }));
                    infectedCount++;
                }, 800);
            }, 2000);
        }
    }, [step]);


    return (
        <div className="h-full flex flex-col bg-slate-950 font-sans text-white select-none relative overflow-hidden">

            {/* BACKGROUND GRID */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.2)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            {/* HEADER: INSTRAP HQ */}
            <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur z-30 flex items-center justify-between px-6 shrink-0">
                <div className="flex items-center gap-2">
                    <Building2 className="text-blue-500" />
                    <span className="font-black tracking-widest text-lg">INSTRAP <span className="text-blue-500">HQ</span></span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-2">
                        <Terminal size={14} />
                        <span>ROLE: JUNIOR ENGINEER</span>
                    </div>
                    <div className="w-px h-4 bg-slate-700" />
                    <div className="flex items-center gap-2">
                        <Cpu size={14} />
                        <span>SYSTEM: ONLINE</span>
                    </div>
                </div>
            </header>

            {/* ONBOARDING MODAL */}
            {step === 'ONBOARDING' && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="max-w-lg w-full bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl relative overflow-hidden animate-fade-in">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />

                        <div className="mb-6 flex gap-4">
                            <div className="w-16 h-16 bg-blue-900/30 rounded-full flex items-center justify-center shrink-0 border border-blue-500/30">
                                <Terminal size={32} className="text-blue-400" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-white mb-2">WELCOME TO THE TEAM</h1>
                                <p className="text-slate-300 leading-relaxed">
                                    Welcome to Instrap HQ. You are the algorithm.
                                    <br /><br />
                                    Your first job: <strong>Train the feed for a new user named Jamie.</strong>
                                    We need to figure out what Jamie likes so we can keep them on the app.
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleStartJob}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95"
                        >
                            START SHIFT <ArrowRight />
                        </button>
                    </div>
                </div>
            )}

            {/* MAIN WORKSPACE */}
            <div className="flex-1 flex flex-col relative z-20">

                {/* VIDEO SELECTOR (WORKBENCH) */}
                {step === 'COLLECT' && (
                    <div className="p-6 shrink-0 animate-slide-down">
                        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl mb-4 flex justify-between items-center shadow-lg">
                            <div>
                                <h2 className="font-bold text-white mb-1">Task: Initialize Profile</h2>
                                <p className="text-xs text-slate-400">Select 5 videos to calibrate Jamie's Interest Graph.</p>
                            </div>
                            <div className="font-mono font-bold text-2xl text-blue-400">
                                {nodes.length}/5
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {VIDEOS.map((video) => {
                                const isCollected = nodes.some(n => n.videoIndex === VIDEOS.indexOf(video));
                                return (
                                    <button
                                        key={video.id}
                                        disabled={isCollected || nodes.length >= 5}
                                        onClick={() => handleVideoClick(video)}
                                        className={`
                                            relative h-20 w-full rounded-lg overflow-hidden border transition-all group
                                            ${isCollected
                                                ? 'border-green-500 opacity-40 grayscale'
                                                : 'border-slate-700 bg-slate-800 hover:border-blue-400 hover:shadow-blue-900/20 hover:-translate-y-1'
                                            }
                                        `}
                                    >
                                        <div className={`absolute inset-0 ${video.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">{video.category}</span>
                                            <span className="text-xs font-bold leading-tight text-white">{video.title}</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* COMPARE / ALERT MODE */}
                {step === 'COMPARE' && (
                    <div className="absolute top-4 left-0 right-0 z-30 flex justify-center pointer-events-none">
                        <div className="bg-red-950/80 backdrop-blur border border-red-500/50 px-6 py-3 rounded-full flex items-center gap-3 animate-pulse shadow-2xl">
                            <AlertTriangle className="text-red-500" />
                            <span className="font-black text-red-100 tracking-widest">VIRAL ANOMALY DETECTED</span>
                        </div>
                    </div>
                )}

                {/* VISUALIZATION AREA */}
                <div className="flex-1 relative overflow-hidden m-4 rounded-2xl border border-slate-800 bg-slate-900/50 shadow-inner">
                    {/* SYSTEM LOG OVERLAY */}
                    <div className="absolute bottom-4 left-4 z-10 font-mono text-[10px] text-green-400 bg-black/50 p-2 rounded backdrop-blur-sm pointer-events-none">
                        {systemLog.map((log, i) => (
                            <div key={i} className="mb-0.5 opacity-80">{log}</div>
                        ))}
                        <div className="w-2 h-4 bg-green-400 animate-pulse inline-block align-middle ml-1" />
                    </div>

                    <div ref={containerRef} className="w-full h-full relative">
                        <svg className="w-full h-full pointer-events-none absolute inset-0">
                            {nodes.map(node => (
                                node.connections.map(targetId => {
                                    const target = nodes.find(n => n.id === targetId);
                                    if (!target) return null;

                                    let stroke = "#3b82f6"; // Default Blue
                                    let opacity = "0.2";
                                    let width = "1";

                                    if (step === 'COMPARE') {
                                        if (node.isOrigin || target.isOrigin) {
                                            stroke = "#ef4444";
                                            opacity = "0.8";
                                            width = "2";
                                        } else if (node.isInfected && target.isInfected) {
                                            stroke = "#ef4444";
                                            opacity = "0.6";
                                        }
                                    }

                                    return (
                                        <line
                                            key={`${node.id}-${targetId}`}
                                            x1={node.x} y1={node.y}
                                            x2={target.x} y2={target.y}
                                            stroke={stroke}
                                            strokeWidth={width}
                                            strokeOpacity={opacity}
                                            className="transition-all duration-1000"
                                        />
                                    );
                                })
                            ))}
                        </svg>

                        {nodes.map(node => (
                            <div
                                key={node.id}
                                className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full flex items-center justify-center transition-all duration-700"
                                style={{ left: node.x, top: node.y }}
                            >
                                {/* Pulse */}
                                <div className={`absolute inset-0 rounded-full animate-ping opacity-20 pointer-events-none ${node.isInfected || node.isOrigin ? 'bg-red-500' : 'bg-blue-500'}`}></div>

                                {/* Core */}
                                <div className={`w-3 h-3 rounded-full border-2 border-white shadow-lg transition-colors duration-1000 z-10
                                    ${node.isOrigin ? 'bg-red-600 w-5 h-5' : node.isInfected ? 'bg-red-500' : 'bg-blue-500'}
                                    `} />

                                {/* Label */}
                                <div className={`absolute top-full mt-2 px-2 py-1 rounded text-[9px] font-bold uppercase whitespace-nowrap border pointer-events-none transition-colors duration-1000 tracking-wider
                                    ${(node.isInfected || node.isOrigin) ? 'bg-red-900/90 border-red-500 text-red-100' : 'bg-slate-800/90 border-slate-600 text-slate-300'}
                                    `}>
                                    {VIDEOS[node.videoIndex].category}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ACTION BUTTONS */}
                {nodes.length >= 5 && step === 'COLLECT' && (
                    <div className="absolute bottom-8 right-8 z-50 animate-bounce">
                        <button
                            onClick={handleContinue}
                            className="bg-green-500 hover:bg-green-400 text-slate-900 font-bold px-8 py-3 rounded-full shadow-lg flex items-center gap-2 transform transition-all hover:scale-105"
                        >
                            <Terminal size={18} /> Run Algorithm <ArrowRight size={18} />
                        </button>
                    </div>
                )}

                {/* REVEAL DIALOG */}
                {step === 'REVEAL' && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
                        <div className="max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
                            <h2 className="text-xl font-bold text-white mb-2">Profile Completed</h2>
                            <p className="text-slate-300 mb-6 text-sm">
                                Excellent work, Engineer. The system now understands that Jamie likes a mix of Science, Cats, and Gaming.
                            </p>

                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 mb-6">
                                <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">Incoming Event</h3>
                                <p className="text-white font-mono text-sm">
                                    &gt; User 'Sibling' accessing device...<br />
                                    &gt; Click detected: "PRANK WARS 2024"<br />
                                    &gt; Calculating impact...
                                </p>
                            </div>

                            <button
                                onClick={handleCompare}
                                className="w-full bg-orange-500 hover:bg-orange-400 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                            >
                                Observe System Reaction <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                )}

                {/* FINAL CTA */}
                {step === 'COMPARE' && nodes.some(n => n.isInfected) && (
                    <div className="absolute bottom-8 right-8 z-50 animate-fade-in delay-1000">
                        <button
                            onClick={handleFinish}
                            className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-3 rounded-full shadow-lg flex items-center gap-2 transform transition-all hover:scale-105"
                        >
                            Analyze Damage <ArrowRight size={18} />
                        </button>
                    </div>
                )}

            </div>

            {/* Knowledge Check */}
            <KnowledgeCheck
                isOpen={showQuiz}
                title="System Report: Incident Analysis"
                onComplete={handleQuizComplete}
                questions={[
                    {
                        id: 1,
                        text: "As the Engineer, you built a balanced profile. Why did the system override it?",
                        options: [
                            "My code was broken",
                            "The system is designed to chase 'Viral' engagement above all else",
                            "Jamie told the system to change"
                        ],
                        correctIndex: 1
                    },
                    {
                        id: 2,
                        text: "What does this tell us about Algorithm Design?",
                        options: [
                            "It's perfect and never makes mistakes",
                            "Use long-term history, not just the last click",
                            "One viral video can accidentally rewrite a user's identity"
                        ],
                        correctIndex: 2
                    }
                ]}
            />
        </div>
    );
};

export default Activity1;
