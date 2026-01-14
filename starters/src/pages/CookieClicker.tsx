import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CookieClicker() {
    const [clicks, setClicks] = useState(0);
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);

    const cookiePrompts = [
        { text: 'Accept All Cookies', type: 'accept' },
        { text: 'Manage Preferences', type: 'manage' },
        { text: 'Accept & Continue', type: 'accept' },
        { text: 'I Agree', type: 'accept' },
        { text: 'Customize Settings', type: 'manage' },
        { text: 'Accept Cookies', type: 'accept' },
        { text: 'Allow All', type: 'accept' },
        { text: 'Reject Non-Essential', type: 'reject' },
    ];

    const handleClick = (type: string) => {
        setClicks(c => c + 1);
        if (clicks >= 6) {
            setFinished(true);
        }
    };

    if (!started) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-white text-sm no-underline">
                    ← Back
                </Link>
                <h1 className="text-4xl font-black mb-4 text-amber-400">🍪 Cookie Consent</h1>
                <p className="text-xl text-slate-300 mb-8 max-w-md">
                    Every website asks you to accept cookies. But what are you actually agreeing to?
                </p>
                <p className="text-slate-400 mb-8 max-w-md">
                    Let's see how many times you click "Accept" without reading...
                </p>
                <button
                    onClick={() => setStarted(true)}
                    className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-xl text-lg"
                >
                    Start Browsing
                </button>
            </div>
        );
    }

    if (finished) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <h1 className="text-4xl font-black mb-4 text-amber-400">🍪 All Done!</h1>
                <p className="text-6xl font-black text-white mb-2">{clicks}</p>
                <p className="text-slate-400 mb-8">times you clicked without reading</p>

                <div className="bg-slate-800 rounded-xl p-6 max-w-lg mb-8 border border-slate-700">
                    <h2 className="text-lg font-bold text-yellow-400 mb-2">🤔 Think About It</h2>
                    <p className="text-slate-300">
                        Each click gave that website permission to:
                    </p>
                    <ul className="text-left text-slate-400 mt-4 space-y-2 text-sm">
                        <li>📊 Track which pages you visit</li>
                        <li>🎯 Show you targeted ads</li>
                        <li>🔗 Share your data with partners</li>
                        <li>📱 Follow you across other websites</li>
                    </ul>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => { setStarted(false); setFinished(false); setClicks(0); }}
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

    const currentPrompt = cookiePrompts[clicks % cookiePrompts.length];

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8">
            <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-white text-sm no-underline">
                ← Exit
            </Link>

            <p className="text-slate-500 mb-4">Website {clicks + 1} of 7</p>

            {/* Fake cookie popup */}
            <div className="bg-slate-800 rounded-2xl p-8 max-w-md border border-slate-600 shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">🍪</span>
                    <h2 className="text-xl font-bold text-white">We Value Your Privacy</h2>
                </div>

                <p className="text-slate-400 text-sm mb-6">
                    We use cookies and similar technologies to help personalize content, tailor and measure ads, and provide a better experience. By clicking accept, you agree to this use.
                </p>

                <div className="space-y-3">
                    <button
                        onClick={() => handleClick('accept')}
                        className="w-full p-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold transition-all"
                    >
                        {currentPrompt.text}
                    </button>
                    <button
                        onClick={() => handleClick('manage')}
                        className="w-full p-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm transition-all"
                    >
                        Manage Preferences
                    </button>
                </div>
            </div>

            <p className="text-amber-400 mt-6 text-sm font-bold">Clicks: {clicks}</p>
        </div>
    );
}
