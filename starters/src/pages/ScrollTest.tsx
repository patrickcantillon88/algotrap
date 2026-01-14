import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Simple simulated content items
const CONTENT = [
    { id: 1, type: 'video', title: '😂 So funny!', likes: '2.3M' },
    { id: 2, type: 'video', title: '🐱 Cute cat compilation', likes: '890K' },
    { id: 3, type: 'video', title: '😱 You won\'t believe this!', likes: '1.2M' },
    { id: 4, type: 'video', title: '🎮 Epic gaming moment', likes: '456K' },
    { id: 5, type: 'video', title: '🍕 Food hack gone wrong', likes: '3.1M' },
    { id: 6, type: 'video', title: '💃 Dance challenge', likes: '782K' },
    { id: 7, type: 'video', title: '🤯 Mind = blown', likes: '2.8M' },
    { id: 8, type: 'video', title: '🎵 Song stuck in my head', likes: '1.5M' },
];

export default function ScrollTest() {
    const [scrollCount, setScrollCount] = useState(0);
    const [timer, setTimer] = useState(30);
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        if (started && timer > 0) {
            const interval = setInterval(() => setTimer(t => t - 1), 1000);
            return () => clearInterval(interval);
        } else if (timer === 0) {
            setFinished(true);
        }
    }, [started, timer]);

    const handleScroll = () => {
        if (started && !finished) {
            setScrollCount(c => c + 1);
        }
    };

    if (!started) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-white text-sm">
                    ← Back
                </Link>
                <h1 className="text-4xl font-black mb-4 text-cyan-400">📱 The Scroll Test</h1>
                <p className="text-xl text-slate-300 mb-8 max-w-md">
                    You have <strong>30 seconds</strong>. How many times will you scroll?
                </p>
                <p className="text-slate-400 mb-8 max-w-md">
                    This shows how apps are designed to keep you scrolling for "just one more"...
                </p>
                <button
                    onClick={() => setStarted(true)}
                    className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-4 rounded-xl text-lg"
                >
                    Start Scrolling
                </button>
            </div>
        );
    }

    if (finished) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <h1 className="text-4xl font-black mb-4 text-cyan-400">⏱️ Time's Up!</h1>
                <p className="text-6xl font-black text-white mb-4">{scrollCount}</p>
                <p className="text-xl text-slate-300 mb-8">times you scrolled</p>

                <div className="bg-slate-800 rounded-xl p-6 max-w-md mb-8 border border-slate-700">
                    <h2 className="text-lg font-bold text-yellow-400 mb-2">🤔 Think About It</h2>
                    <p className="text-slate-300">
                        In just 30 seconds, you scrolled {scrollCount} times.
                        Imagine doing that for 30 minutes... or an hour!
                    </p>
                    <p className="text-slate-400 mt-4 text-sm">
                        Apps are designed to make scrolling feel automatic.
                        That's not an accident — it's <strong>engineering</strong>.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => { setStarted(false); setFinished(false); setScrollCount(0); setTimer(30); }}
                        className="bg-slate-700 hover:bg-slate-600 text-white font-bold px-6 py-3 rounded-xl"
                    >
                        Try Again
                    </button>
                    <Link
                        to="/"
                        className="bg-green-500 hover:bg-green-400 text-black font-bold px-6 py-3 rounded-xl no-underline"
                    >
                        Back to Starters
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black flex flex-col">
            {/* Timer bar */}
            <div className="fixed top-0 left-0 right-0 bg-slate-900 p-4 z-10 flex justify-between items-center border-b border-slate-700">
                <Link to="/" className="text-slate-500 hover:text-white text-sm font-bold no-underline flex items-center gap-2">
                    ← Exit
                </Link>
                <span className="text-cyan-400 font-bold">Scrolls: {scrollCount}</span>
                <span className="text-2xl font-mono font-bold text-white">{timer}s</span>
            </div>

            {/* Fake feed */}
            <div className="pt-20 pb-8 px-4 max-w-md mx-auto w-full">
                {CONTENT.map((item) => (
                    <div
                        key={item.id}
                        onClick={handleScroll}
                        className="bg-slate-800 rounded-xl mb-4 p-6 border border-slate-700 cursor-pointer hover:border-cyan-500 transition-all active:scale-95"
                    >
                        <div className="text-4xl mb-3">{item.title.split(' ')[0]}</div>
                        <p className="font-bold text-white text-lg mb-2">{item.title}</p>
                        <p className="text-slate-400 text-sm">❤️ {item.likes} likes</p>
                    </div>
                ))}

                <p className="text-center text-slate-500 py-8">Keep scrolling... tap cards to count!</p>

                {/* Infinite scroll illusion */}
                {CONTENT.map((item) => (
                    <div
                        key={`dup-${item.id}`}
                        onClick={handleScroll}
                        className="bg-slate-800 rounded-xl mb-4 p-6 border border-slate-700 cursor-pointer hover:border-cyan-500 transition-all active:scale-95"
                    >
                        <div className="text-4xl mb-3">{item.title.split(' ')[0]}</div>
                        <p className="font-bold text-white text-lg mb-2">{item.title}</p>
                        <p className="text-slate-400 text-sm">❤️ {item.likes} likes</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
