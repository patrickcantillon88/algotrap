import { useState } from 'react';
import { Link } from 'react-router-dom';

const INTERESTS = [
    { id: 'gaming', emoji: '🎮', label: 'Gaming' },
    { id: 'music', emoji: '🎵', label: 'Music' },
    { id: 'sports', emoji: '⚽', label: 'Sports' },
    { id: 'animals', emoji: '🐶', label: 'Animals' },
    { id: 'comedy', emoji: '😂', label: 'Funny Videos' },
    { id: 'food', emoji: '🍕', label: 'Food' },
    { id: 'art', emoji: '🎨', label: 'Art & Drawing' },
    { id: 'science', emoji: '🔬', label: 'Science' },
];

const PREDICTIONS: Record<string, string[]> = {
    gaming: ['You stay up late', 'You like watching streamers', 'You might buy gaming gear'],
    music: ['You listen while doing homework', 'You follow artists online', 'You might go to concerts'],
    sports: ['You play on a team', 'You watch matches with friends', 'You might buy sports clothes'],
    animals: ['You have or want a pet', 'You watch cute videos', 'You care about nature'],
    comedy: ['You share memes with friends', 'You like to make others laugh', 'You watch late at night'],
    food: ['You try new recipes', 'You take photos of food', 'You might order takeaway'],
    art: ['You doodle in class', 'You like creative apps', 'You might buy art supplies'],
    science: ['You ask lots of questions', 'You like experiments', 'You might watch documentaries'],
};

export default function ForYou() {
    const [step, setStep] = useState<'intro' | 'select' | 'reveal'>('intro');
    const [selected, setSelected] = useState<string[]>([]);

    const toggleInterest = (id: string) => {
        setSelected(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    if (step === 'intro') {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8 text-center">
                <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-white text-sm">
                    ← Back
                </Link>
                <h1 className="text-4xl font-black mb-4 text-pink-500">🔮 For You Reveal</h1>
                <p className="text-xl text-slate-300 mb-8 max-w-md">
                    Apps create a "For You" page based on what you like.
                </p>
                <p className="text-slate-400 mb-8 max-w-md">
                    Let's see how quickly the app can figure out things about you...
                </p>
                <button
                    onClick={() => setStep('select')}
                    className="bg-pink-500 hover:bg-pink-400 text-white font-bold px-8 py-4 rounded-xl text-lg"
                >
                    Let's Try It!
                </button>
            </div>
        );
    }

    if (step === 'select') {
        return (
            <div className="min-h-screen bg-slate-900 p-8">
                <Link to="/" className="text-slate-500 hover:text-white text-sm mb-4 inline-block">
                    ← Back
                </Link>

                <h1 className="text-2xl font-bold text-center mb-2 text-white">Pick 3 things you like</h1>
                <p className="text-slate-400 text-center mb-8">Just 3 choices. That's all the app needs.</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
                    {INTERESTS.map((interest) => (
                        <button
                            key={interest.id}
                            onClick={() => toggleInterest(interest.id)}
                            className={`p-6 rounded-xl border-2 transition-all ${selected.includes(interest.id)
                                ? 'bg-pink-500/20 border-pink-500'
                                : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                                }`}
                        >
                            <span className="text-4xl block mb-2">{interest.emoji}</span>
                            <span className="text-white font-medium">{interest.label}</span>
                        </button>
                    ))}
                </div>

                {selected.length >= 3 && (
                    <div className="text-center">
                        <button
                            onClick={() => setStep('reveal')}
                            className="bg-pink-500 hover:bg-pink-400 text-white font-bold px-8 py-4 rounded-xl text-lg"
                        >
                            See What The App Knows 🔮
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 p-8">
            <Link to="/" className="text-slate-500 hover:text-white text-sm mb-6 inline-flex items-center gap-2 no-underline">
                ← Exit
            </Link>

            <h1 className="text-3xl font-black text-center mb-2 text-pink-500">🔮 The App Predicts...</h1>
            <p className="text-slate-400 text-center mb-8">Based on just 3 choices, here's what it "knows" about you:</p>

            <div className="max-w-2xl mx-auto space-y-6 mb-8">
                {selected.slice(0, 3).map((id) => {
                    const interest = INTERESTS.find(i => i.id === id)!;
                    const predictions = PREDICTIONS[id];

                    return (
                        <div key={id} className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <span>{interest.emoji}</span> Because you like {interest.label}...
                            </h2>
                            <ul className="space-y-2">
                                {predictions.map((pred, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-300">
                                        <span className="text-pink-500">→</span> {pred}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500 rounded-xl p-6 max-w-2xl mx-auto mb-8">
                <h2 className="text-lg font-bold text-yellow-400 mb-2">🤔 Is This Creepy or Cool?</h2>
                <p className="text-slate-300">
                    With just <strong>3 choices</strong>, the app already made <strong>{selected.slice(0, 3).length * 3} predictions</strong> about you.
                </p>
                <p className="text-slate-400 mt-2 text-sm">
                    Now imagine what happens after weeks of scrolling, liking, and watching...
                </p>
            </div>

            <div className="text-center flex gap-4 justify-center">
                <button
                    onClick={() => { setStep('intro'); setSelected([]); }}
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
