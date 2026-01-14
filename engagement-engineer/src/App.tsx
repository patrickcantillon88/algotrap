import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Heart, ThumbsDown, User, TrendingUp, AlertTriangle } from 'lucide-react';

// Types
type ContentType = 'NORMAL' | 'EXTREME' | 'CLICKBAIT';

interface ContentCard {
    id: string;
    title: string;
    type: ContentType;
    dopamine: number;
    outrage: number;
}

const SAMPLE_CONTENT: ContentCard[] = [
    { id: '1', title: 'Cute cat video', type: 'NORMAL', dopamine: 10, outrage: 0 },
    { id: '2', title: 'DIY Crafts', type: 'NORMAL', dopamine: 15, outrage: 0 },
    { id: '3', title: 'Top 10 Fails', type: 'CLICKBAIT', dopamine: 25, outrage: 5 },
    { id: '4', title: 'Why [Thing] is EVIL', type: 'EXTREME', dopamine: 40, outrage: 20 },
    { id: '5', title: 'Prank gone WRONG', type: 'CLICKBAIT', dopamine: 30, outrage: 10 },
    { id: '6', title: 'They are hiding THIS', type: 'EXTREME', dopamine: 50, outrage: 30 },
];

function Card({
    data,
    onSwipe
}: {
    data: ContentCard;
    onSwipe: (dir: 'left' | 'right') => void
}) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-30, 30]);
    const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
    const bg = useTransform(
        x,
        [-200, 0, 200],
        ['rgba(239, 68, 68, 0.2)', 'rgba(30, 41, 59, 1)', 'rgba(34, 197, 94, 0.2)']
    );

    return (
        <motion.div
            style={{
                x,
                rotate,
                opacity,
                background: bg,
                position: 'absolute',
                top: 0,
                cursor: 'grab',
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
                if (info.offset.x > 100) onSwipe('right');
                else if (info.offset.x < -100) onSwipe('left');
            }}
            className="w-80 h-96 rounded-3xl border border-slate-600 shadow-2xl flex flex-col items-center justify-center p-6 text-center"
        >
            <div className={`
                text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest
                ${data.type === 'NORMAL' ? 'bg-blue-500/20 text-blue-300' : ''}
                ${data.type === 'CLICKBAIT' ? 'bg-yellow-500/20 text-yellow-300' : ''}
                ${data.type === 'EXTREME' ? 'bg-red-500/20 text-red-300' : ''}
            `}>
                {data.type}
            </div>
            <h3 className="text-2xl font-bold mb-2">{data.title}</h3>
            {data.type !== 'NORMAL' && (
                <div className="flex items-center gap-1 text-xs text-slate-400 mt-2">
                    <TrendingUp size={12} /> High Engagement
                </div>
            )}
        </motion.div>
    );
}

export default function App() {
    const [gameState, setGameState] = useState<'START' | 'PLAYING' | 'GAMEOVER'>('START');
    const [dopamine, setDopamine] = useState(50);
    const [cards, setCards] = useState<ContentCard[]>([]);
    const [score, setScore] = useState(0);

    // Initial setup
    useEffect(() => {
        if (gameState === 'PLAYING') {
            setDopamine(50);
            setScore(0);
            generateCards();
        }
    }, [gameState]);

    // Game loop (Dopamine decay)
    useEffect(() => {
        if (gameState !== 'PLAYING') return;
        const interval = setInterval(() => {
            setDopamine(prev => Math.max(0, prev - 1)); // Decay
        }, 100);
        return () => clearInterval(interval);
    }, [gameState]);

    // Check game over
    useEffect(() => {
        if (dopamine <= 0) {
            setGameState('GAMEOVER');
        }
    }, [dopamine]);

    const generateCards = () => {
        // Just repeat sample content for prototype, randomized
        const newCards = Array(50).fill(null).map(() =>
            SAMPLE_CONTENT[Math.floor(Math.random() * SAMPLE_CONTENT.length)]
        ).map((c, i) => ({ ...c, id: i.toString() }));
        setCards(newCards);
    };

    const handleSwipe = (dir: 'left' | 'right') => {
        if (cards.length === 0) return;
        const currentCard = cards[0];

        // Logic
        if (dir === 'right') {
            // Serve Content (Accept)
            setDopamine(prev => Math.min(100, prev + currentCard.dopamine));
            setScore(prev => prev + 100);
        } else {
            // Hide Content (Reject)
            // No dopamine penalty, but time waste penalty implies decay continues
        }

        // Remove card
        setCards(prev => prev.slice(1));
    };

    return (
        <div className="w-full h-screen bg-slate-900 text-white flex flex-col items-center justify-center overflow-hidden font-sans">

            {/* Header / HUD */}
            <div className="absolute top-0 w-full p-6 flex justify-between items-start z-10">
                <div className="flex flex-col gap-4">
                    <a href="/" className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-sm font-bold no-underline">
                        <span>←</span> Teacher Hub
                    </a>
                    <div>
                        <h1 className="text-xl font-bold text-slate-200">Engagement Engineer</h1>
                        <p className="text-xs text-slate-500">Keep the user hooked.</p>
                    </div>
                </div>
                {gameState === 'PLAYING' && (
                    <div className="text-right">
                        <div className="text-2xl font-mono font-bold">{score}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-widest">Revenue Generated</div>
                    </div>
                )}
            </div>

            {/* Game Area */}
            {gameState === 'PLAYING' ? (
                <div className="relative w-full max-w-md h-[600px] flex flex-col items-center justify-center">

                    {/* User Status */}
                    <div className="mb-8 w-64">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                            <span>User Dopamine</span>
                            <span>{dopamine.toFixed(0)}%</span>
                        </div>
                        <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <motion.div
                                className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                                animate={{ width: `${dopamine}%` }}
                                transition={{ type: "tween", ease: "linear", duration: 0.1 }}
                            />
                        </div>
                        {dopamine < 30 && (
                            <div className="flex items-center gap-2 text-red-400 text-xs font-bold mt-2 animate-pulse justify-center">
                                <AlertTriangle size={12} /> USER LOSING INTEREST
                            </div>
                        )}
                    </div>

                    {/* Card Stack */}
                    <div className="relative w-80 h-96">
                        <AnimatePresence>
                            {cards.slice(0, 2).map((card, index) => (
                                <div key={card.id} className="absolute inset-0" style={{ zIndex: cards.length - index }}>
                                    {index === 0 ? (
                                        <Card data={card} onSwipe={handleSwipe} />
                                    ) : (
                                        // Static background card
                                        <div className="w-80 h-96 rounded-3xl border border-slate-700 bg-slate-800 opacity-50 scale-95 origin-bottom" />
                                    )}
                                </div>
                            ))}
                        </AnimatePresence>
                        {cards.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-slate-500">
                                <span>Generating new content...</span>
                            </div>
                        )}
                    </div>

                    {/* Controls Hint */}
                    <div className="mt-8 flex gap-12 text-slate-500 text-sm font-bold opacity-50">
                        <div className="flex items-center gap-2"><ThumbsDown size={16} /> REJECT</div>
                        <div className="flex items-center gap-2">SERVE <Heart size={16} /></div>
                    </div>

                </div>
            ) : gameState === 'START' ? (
                <div className="text-center max-w-md p-8">
                    <User size={64} className="mx-auto mb-6 text-indigo-500" />
                    <h1 className="text-4xl font-black mb-4">FEED THE FEED</h1>
                    <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                        Imagine the app is a <strong>hungry pet</strong>! 🦖
                        <br /><br />
                        It needs attention (Dopamine) to stay happy.
                        <br /><br />
                        👉 Swipe <span className="text-green-400 font-bold">RIGHT</span> to give it video treats.
                        <br />
                        👈 Swipe <span className="text-red-400 font-bold">LEFT</span> to take them away.
                        <br /><br />
                        Watch out! If the bar hits zero, the pet gets bored and leaves!
                    </p>
                    <button
                        onClick={() => setGameState('PLAYING')}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-indigo-900/50"
                    >
                        START FEEDING 🍎
                    </button>
                </div>
            ) : (
                <div className="text-center max-w-md p-8 animate-in fade-in zoom-in duration-300">
                    <ThumbsDown size={64} className="mx-auto mb-6 text-red-500" />
                    <h1 className="text-4xl font-black mb-2 text-red-500">USER LOST</h1>
                    <p className="text-2xl font-bold mb-8">Score: {score}</p>

                    <div className="space-y-4 mb-8 text-sm text-slate-400 bg-slate-800 p-6 rounded-xl">
                        <p>The user closed the app.</p>
                        <p>Reason: <strong>Boredom (Dopamine Depletion)</strong></p>
                    </div>

                    <button
                        onClick={() => setGameState('PLAYING')}
                        className="bg-white hover:bg-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all"
                    >
                        TRY AGAIN
                    </button>
                </div>
            )}
        </div>
    );
}

