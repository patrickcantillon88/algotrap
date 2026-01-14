import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { RefreshCw, Play, Info } from 'lucide-react';

const EchoChamberGame = () => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<Matter.Engine | null>(null);
    const [gameState, setGameState] = useState<'START' | 'PLAYING' | 'WON'>('START');
    const [score, setScore] = useState(0);

    // Game Logic
    useEffect(() => {
        if (!sceneRef.current || gameState !== 'PLAYING') return;

        // Setup Matter.js
        const Engine = Matter.Engine,
            Render = Matter.Render,
            World = Matter.World,
            Bodies = Matter.Bodies,
            Mouse = Matter.Mouse,
            MouseConstraint = Matter.MouseConstraint,
            Composite = Matter.Composite,
            Events = Matter.Events;

        const engine = Engine.create();
        engineRef.current = engine;
        engine.gravity.y = 0; // Top-down view, no gravity

        const render = Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: 800,
                height: 600,
                wireframes: false,
                background: '#1e293b'
            }
        });

        // --- Create Echo Chamber (Cluster of bubbles) ---
        const bubbles: Matter.Body[] = [];
        const clusterX = 400;
        const clusterY = 300;

        for (let i = 0; i < 30; i++) {
            const bubble = Bodies.circle(
                clusterX + (Math.random() - 0.5) * 100,
                clusterY + (Math.random() - 0.5) * 100,
                20,
                {
                    restitution: 0.9,
                    render: { fillStyle: '#6366f1' }, // Blue bubbles (Echo Chamber)
                    label: 'echo-bubble'
                }
            );
            bubbles.push(bubble);
        }

        // Walls
        const walls = [
            Bodies.rectangle(400, 0, 810, 60, { isStatic: true, render: { fillStyle: '#334155' } }),
            Bodies.rectangle(400, 600, 810, 60, { isStatic: true, render: { fillStyle: '#334155' } }),
            Bodies.rectangle(800, 300, 60, 600, { isStatic: true, render: { fillStyle: '#334155' } }),
            Bodies.rectangle(0, 300, 60, 600, { isStatic: true, render: { fillStyle: '#334155' } })
        ];

        World.add(engine.world, [...bubbles, ...walls]);

        // Mouse Interaction (Shooting mechanism logic simplified to click-to-spawn for prototype)
        // Ideally: Aim and shoot "Fact Orbs"

        // Input Handling
        const mouse = Mouse.create(render.canvas);
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: {
                    visible: false
                }
            }
        });
        World.add(engine.world, mouseConstraint);

        // Collision Logic
        Events.on(engine, 'collisionStart', (event) => {
            const pairs = event.pairs;
            pairs.forEach((pair) => {
                const bodyA = pair.bodyA;
                const bodyB = pair.bodyB;

                if ((bodyA.label === 'fact-orb' && bodyB.label === 'echo-bubble') ||
                    (bodyB.label === 'fact-orb' && bodyA.label === 'echo-bubble')) {

                    // Simple logic: Fact orb destroys echo bubble
                    const bubble = bodyA.label === 'echo-bubble' ? bodyA : bodyB;
                    Composite.remove(engine.world, bubble);
                    setScore(prev => prev + 1);
                }
            });
        });

        Engine.run(engine);
        Render.run(render);

        return () => {
            Render.stop(render);
            if (engineRef.current) Engine.clear(engineRef.current);
            render.canvas.remove();
        };

    }, [gameState]);

    const shootOrb = (type: 'CONFIRM' | 'BUST') => {
        if (!engineRef.current) return;

        // Spawn at bottom center
        const orb = Matter.Bodies.circle(400, 500, 15, {
            label: type === 'BUST' ? 'fact-orb' : 'echo-bubble-new',
            render: { fillStyle: type === 'BUST' ? '#fbbf24' : '#6366f1' },
            force: { x: (Math.random() - 0.5) * 0.05, y: -0.05 }
        });

        Matter.World.add(engineRef.current.world, orb);
    };

    return (
        <div className="w-full h-screen flex flex-col items-center justify-center bg-slate-900 p-4 font-sans text-white relative">
            <a href="/" className="absolute top-6 left-6 flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold no-underline">
                <span>←</span> Teacher Hub
            </a>

            <h1 className="text-3xl font-black mb-2 tracking-tight">ECHO CHAMBER BREAKER</h1>
            <p className="text-slate-400 mb-6">Launch <span className="text-amber-400 font-bold">Diverse Perspectives</span> to break the bubble.</p>

            {gameState === 'PLAYING' ? (
                <>
                    <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-slate-700" style={{ width: 800, height: 600 }}>
                        <div ref={sceneRef} className="absolute inset-0" />
                        <div className="absolute top-4 left-4 font-mono font-bold text-2xl">
                            SCORE: {score}
                        </div>
                    </div>

                    <div className="mt-8 flex gap-4">
                        <button
                            onClick={() => shootOrb('BUST')}
                            className="bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-xl font-bold text-lg shadow-lg transform active:scale-95 transition-all"
                        >
                            SHOOT FACT (BREAK) 💥
                        </button>
                        <button
                            onClick={() => shootOrb('CONFIRM')}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transform active:scale-95 transition-all opacity-50"
                        >
                            SHOOT OPINION (GROW) 🗣️
                        </button>
                    </div>
                </>
            ) : (
                <div className="text-center bg-slate-800 p-12 rounded-3xl shadow-xl max-w-2xl border border-slate-700">
                    <RefreshCw size={64} className="mx-auto mb-6 text-indigo-500 animate-spin-slow" />
                    <h2 className="text-2xl font-bold mb-4 text-indigo-400">Can you break the bubble? 🫧</h2>
                    <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                        Sometimes we get trapped in a "Bubble" where everyone agrees with us.
                        It looks cozy, but it stops us from learning!
                        <br /><br />
                        Your job is to <strong>POP</strong> the blue opinion bubbles.
                        <br /><br />
                        Launch the <span className="text-amber-400 font-bold">New Ideas (Yellow Ball)</span> to break them open!
                    </p>
                    <button
                        onClick={() => setGameState('PLAYING')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-xl font-bold text-xl shadow-xl transform hover:scale-105 transition-all"
                    >
                        START POPPING 📌
                    </button>
                </div>
            )}
        </div>
    );
};

export default EchoChamberGame;
