import { useState } from 'react';
import { Link } from 'react-router-dom';

const SCENARIOS = [
    {
        id: 1,
        ad: '🎮 New Gaming Headset - 50% Off!',
        reason: 'You searched for "gaming setup" last week',
        icon: '🎮'
    },
    {
        id: 2,
        ad: '🍕 Pizza Hut near you - Order now!',
        reason: 'It\'s dinner time and you\'re at home',
        icon: '🍕'
    },
    {
        id: 3,
        ad: '📚 Help with homework - Try this app!',
        reason: 'You searched "maths help" on Google',
        icon: '📚'
    },
    {
        id: 4,
        ad: '👟 New trainers your friends are wearing',
        reason: 'Your friend bought these and you\'re connected',
        icon: '👟'
    },
    {
        id: 5,
        ad: '🎂 Birthday gift ideas for MUM',
        reason: 'Your calendar shows "Mum\'s birthday" next week',
        icon: '🎂'
    },
];

export default function AdDetective() {
    const [step, setStep] = useState(0);
    const [score, setScore] = useState(0);
    const [guesses, setGuesses] = useState<boolean[]>([]);

    const currentScenario = SCENARIOS[step];
    const finished = step >= SCENARIOS.length;

    const OPTIONS = [
        'Your search history',
        'Your location & time',
        'Your friends\' activity',
        'Your calendar',
        'Random / luck',
    ];

    const CORRECT_ANSWERS: Record<number, number> = {
        1: 0, // search history
        2: 1, // location & time
        3: 0, // search history
        4: 2, // friends
        5: 3, // calendar
    };

    const handleGuess = (optionIndex: number) => {
        const correct = CORRECT_ANSWERS[currentScenario.id] === optionIndex;
        setGuesses([...guesses, correct]);
        if (correct) setScore(s => s + 1);
        setStep(s => s + 1);
    };

    if (step === 0 && guesses.length === 0) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-white text-sm">
                    ← Back
                </Link>
                <h1 className="text-4xl font-black mb-4 text-green-400">🔍 Ad Detective</h1>
                <p className="text-xl text-slate-300 mb-8 max-w-md">
                    Ads don't appear by accident. Can you figure out WHY each ad was shown?
                </p>
                <button
                    onClick={() => { }}
                    className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl text-lg"
                >
                    Start Investigating
                </button>
                <p className="text-slate-500 mt-4 text-sm">Click above or tap an answer below to begin!</p>

                {/* Show first scenario immediately */}
                <div className="mt-8 bg-slate-800 rounded-xl p-6 max-w-md border border-slate-700">
                    <p className="text-slate-400 text-sm mb-2">You see this ad:</p>
                    <div className="text-2xl font-bold text-white mb-4">
                        {SCENARIOS[0].icon} {SCENARIOS[0].ad}
                    </div>
                    <p className="text-slate-400 mb-4">Why do you think this ad appeared?</p>
                    <div className="space-y-2">
                        {OPTIONS.map((option, i) => (
                            <button
                                key={i}
                                onClick={() => handleGuess(i)}
                                className="w-full p-3 rounded-lg bg-slate-700 hover:bg-green-500 hover:text-black text-white text-left transition-all"
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (finished) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <h1 className="text-4xl font-black mb-4 text-green-400">🕵️ Investigation Complete!</h1>
                <p className="text-6xl font-black text-white mb-2">{score}/{SCENARIOS.length}</p>
                <p className="text-slate-400 mb-8">correct guesses</p>

                <div className="bg-slate-800 rounded-xl p-6 max-w-lg mb-8 border border-slate-700">
                    <h2 className="text-lg font-bold text-yellow-400 mb-4">🔍 What Did We Learn?</h2>
                    <ul className="text-left space-y-3 text-slate-300">
                        <li>✅ Ads use your <strong>search history</strong></li>
                        <li>✅ Ads know your <strong>location and time</strong></li>
                        <li>✅ Ads see your <strong>friends' activity</strong></li>
                        <li>✅ Ads can read your <strong>calendar</strong></li>
                    </ul>
                    <p className="text-slate-400 mt-4 text-sm">
                        Nothing is random. Every ad is chosen using data about YOU.
                    </p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => { setStep(0); setScore(0); setGuesses([]); }}
                        className="bg-slate-700 hover:bg-slate-600 text-white font-bold px-6 py-3 rounded-xl"
                    >
                        Play Again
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
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8">
            <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-white text-sm no-underline flex items-center gap-2">
                ← Exit
            </Link>
            <div className="text-slate-500 mb-4">Question {step + 1} of {SCENARIOS.length}</div>

            <div className="bg-slate-800 rounded-xl p-6 max-w-md border border-slate-700">
                <p className="text-slate-400 text-sm mb-2">You see this ad:</p>
                <div className="text-2xl font-bold text-white mb-6">
                    {currentScenario.icon} {currentScenario.ad}
                </div>

                <p className="text-slate-400 mb-4">Why do you think this ad appeared?</p>

                <div className="space-y-2">
                    {OPTIONS.map((option, i) => (
                        <button
                            key={i}
                            onClick={() => handleGuess(i)}
                            className="w-full p-3 rounded-lg bg-slate-700 hover:bg-green-500 hover:text-black text-white text-left transition-all"
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

            {guesses.length > 0 && (
                <div className="mt-4 text-sm text-slate-500">
                    Previous answer: {guesses[guesses.length - 1] ? '✅ Correct!' : '❌ Not quite'}
                </div>
            )}
        </div>
    );
}
