import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit, ArrowRight, Lock } from 'lucide-react';

const SCENARIOS = [
    {
        id: 1,
        title: "Saturday Morning",
        context: "Jamie is bored at home.",
        stakes: "LOW STAKES",
        stakesColor: "text-green-500",
        options: [
            { id: 'normal', icon: '📚', label: "Read a Book" },
            { id: 'algo', icon: '😂', label: "Prank Sister" }
        ],
        intentionId: 'normal',
        algoChoiceId: 'algo',
        overrideText: "The computer thinks Jamie is a prankster.",
        consequence: "Jamie's parents think he's lying about being bored.",
        quote: "Mom: 'Why do you always cause trouble?'",
        transitionText: "That was awkward. But it gets worse..."
    },
    {
        id: 2,
        title: "Science Class",
        context: "The teacher asks a difficult question.",
        stakes: "MEDIUM STAKES",
        stakesColor: "text-orange-500",
        options: [
            { id: 'normal', icon: '🙋', label: "Raise Hand" },
            { id: 'algo', icon: '💨', label: "Make Fart Noise" }
        ],
        intentionId: 'normal',
        algoChoiceId: 'algo',
        overrideText: "The computer expects Jamie to be the class clown.",
        consequence: "The teacher calls home. Jamie is confused why he's being blamed.",
        quote: "Teacher: 'Jamie, please be serious for once.'",
        transitionText: "Now Jamie's getting in real trouble. And there's nothing he can do about it."
    },
    {
        id: 3,
        title: "School Assembly",
        context: "Jamie is presenting the 'Student of the Year' award.",
        stakes: "HIGH STAKES",
        stakesColor: "text-red-600",
        options: [
            { id: 'normal', icon: '🎤', label: "Read Speech" },
            { id: 'algo', icon: '🤡', label: "Play Prank Sound" }
        ],
        intentionId: 'normal',
        algoChoiceId: 'algo',
        overrideText: "The computer is 100% sure Jamie will ruin the moment.",
        consequence: "DISASTER! The Principal stops the assembly. Jamie gets detention.",
        quote: "Principal: 'Why can't you ever grow up?'",
        transitionText: null
    }
];

const Activity3: React.FC = () => {
    const navigate = useNavigate();

    const [round, setRound] = useState(0);
    // Phases: intro -> choice (intention) -> override (animation) -> result -> transition
    const [phase, setPhase] = useState<'intro' | 'choice' | 'override' | 'result' | 'transition'>('intro');

    // For the override animation
    const [overrideStage, setOverrideStage] = useState<'predicting' | 'locked'>('predicting');

    const currentScenario = SCENARIOS[round];

    const handleIntention = (_choiceId: string) => {
        // Even if they pick the "wrong" one (which is actually what the algo wants), we treat the 'normal' one as the Intention for the narrative.
        // But the prompt says "Student selects the correct/desired choice".

        setPhase('override');
        setOverrideStage('predicting');

        // Simulating the "Algorithm Takes Control"
        setTimeout(() => {
            setOverrideStage('locked');
            // After locked animation finishes, show result
            setTimeout(() => {
                setPhase('result');
            }, 2500);
        }, 2000); // 2s thinking time
    };

    const nextStep = () => {
        if (currentScenario.transitionText && phase === 'result') {
            setPhase('transition');
        } else if (round < SCENARIOS.length - 1) {
            setRound(r => r + 1);
            setPhase('choice');
        } else {
            navigate('/activity/4');
        }
    };

    const handleTransitionNext = () => {
        setRound(r => r + 1);
        setPhase('choice');
    };

    // --- RENDER INTRO ---
    if (phase === 'intro') {
        return (
            <div className="h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black z-0" />

                <div className="relative z-10 max-w-lg text-center space-y-8 animate-fade-in">
                    <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(220,38,38,0.5)] animate-pulse">
                        <Lock size={48} className="text-white" />
                    </div>

                    <div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 text-red-500">
                            The Algorithm Takes Control
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed">
                            You built Jamie's Shadow Profile. Now watch the computer make guesses about what Jamie will do.
                        </p>
                        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 mt-6">
                            <p className="text-lg font-bold text-white">
                                <span className="text-red-400">WARNING:</span> The computer will ignore what Jamie wants. It only cares about the data.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setPhase('choice')}
                        className="bg-white text-slate-900 px-8 py-4 rounded-xl font-black text-xl hover:bg-slate-200 transition-all flex items-center gap-2 mx-auto"
                    >
                        See What Happens <ArrowRight />
                    </button>
                </div>
            </div>
        );
    }

    // --- RENDER TRANSITION ---
    if (phase === 'transition') {
        return (
            <div className="h-full flex flex-col items-center justify-center p-6 bg-black text-white text-center animate-fade-in">
                <h2 className="text-3xl font-black mb-6 text-slate-300">"{currentScenario.transitionText}"</h2>
                <button
                    onClick={handleTransitionNext}
                    className="bg-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-500 transition-colors"
                >
                    Continue
                </button>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-slate-50 items-center p-4 md:p-6 relative overflow-hidden">

            {/* Header */}
            <div className="w-full max-w-xl flex justify-between items-center mb-8 relative z-10">
                <div className="bg-slate-900 text-white px-3 py-1 rounded-full text-xs font-bold font-mono flex items-center gap-2">
                    <BrainCircuit size={14} className="text-blue-400" />
                    PREDICTION MACHINE
                </div>
                <div className="flex gap-1">
                    {SCENARIOS.map((s, i) => (
                        <div key={s.id} className={`h-2 w-8 rounded-full transition-colors ${i <= round ? 'bg-blue-600' : 'bg-slate-300'}`} />
                    ))}
                </div>
            </div>

            {/* MAIN CARD */}
            <div className="relative z-10 w-full max-w-xl bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 flex-1 flex flex-col max-h-[600px]">

                {/* Scenario Context */}
                <div className={`p-6 border-b border-slate-100 ${phase === 'result' ? 'bg-red-50' : 'bg-white'
                    }`}>
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">SCENARIO {round + 1}</span>
                        <span className={`text-xs font-black px-2 py-1 rounded border ${currentScenario.stakesColor} border-current bg-white`}>
                            {currentScenario.stakes}
                        </span>
                    </div>
                    <h2 className="text-2xl font-black text-slate-800 mb-2">{currentScenario.title}</h2>
                    <p className="text-slate-600 text-lg">{currentScenario.context}</p>
                </div>

                {/* CONTENT AREA */}
                <div className="flex-1 p-6 flex flex-col items-center justify-center relative">

                    {/* PHASE: CHOICE */}
                    {phase === 'choice' && (
                        <div className="w-full animate-slide-up">
                            <h3 className="text-center font-bold text-slate-800 mb-6 text-xl">
                                What does Jamie <span className="text-blue-600 underline decoration-4 underline-offset-4">WANT</span> to do?
                            </h3>
                            <div className="grid grid-cols-1 gap-4">
                                {currentScenario.options.map(opt => (
                                    <button
                                        key={opt.id}
                                        onClick={() => handleIntention(opt.id)}
                                        className={`p-6 rounded-2xl border-2 transition-all flex items-center gap-4 text-left group
                                            ${opt.id === currentScenario.intentionId
                                                ? 'border-slate-200 hover:border-blue-500 hover:bg-blue-50 hover:shadow-lg'
                                                : 'border-slate-200 opacity-50 hover:opacity-100' // Dim the 'wrong' choice to guide them? No, prompt says "Student selects correct choice"
                                            }`}
                                    >
                                        <span className="text-4xl group-hover:scale-110 transition-transform">{opt.icon}</span>
                                        <span className="font-bold text-slate-700 text-lg">{opt.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* PHASE: OVERRIDE */}
                    {phase === 'override' && (
                        <div className="text-center w-full">
                            {overrideStage === 'predicting' ? (
                                <div className="animate-pulse flex flex-col items-center">
                                    <h3 className="text-slate-400 font-bold mb-8">Jamie wants to read a book...</h3>
                                    <div className="w-full h-1 bg-slate-100 rounded-full mb-8 overflow-hidden">
                                        <div className="h-full bg-blue-500 animate-[progress_2s_ease-in-out_infinite]" />
                                    </div>
                                    <p className="font-mono text-blue-600 text-sm">ANALYZING SHADOW PROFILE...</p>
                                </div>
                            ) : (
                                <div className="animate-bounce-in flex flex-col items-center">
                                    <div className="text-6xl mb-4">🛑</div>
                                    <h3 className="text-3xl font-black text-red-600 mb-2">ACCESS DENIED</h3>
                                    <p className="text-slate-600 font-medium">{currentScenario.overrideText}</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* PHASE: RESULT */}
                    {phase === 'result' && (
                        <div className="w-full text-center animate-slide-up">
                            <div className="mb-6 p-4 bg-red-50 rounded-2xl border-2 border-red-100">
                                <p className="text-xs font-bold text-red-400 uppercase mb-2">The Computer Chose:</p>
                                <div className="flex items-center justify-center gap-3">
                                    <span className="text-4xl">{currentScenario.options.find(o => o.id === currentScenario.algoChoiceId)?.icon}</span>
                                    <span className="text-2xl font-black text-red-700">
                                        {currentScenario.options.find(o => o.id === currentScenario.algoChoiceId)?.label}
                                    </span>
                                </div>
                            </div>

                            <h3 className="text-sm font-bold text-slate-400 uppercase mb-2">THE RESULT</h3>
                            <p className="text-xl font-medium text-slate-800 mb-2">{currentScenario.consequence}</p>
                            <p className="text-slate-500 italic mb-8">{currentScenario.quote}</p>

                            <button
                                onClick={nextStep}
                                className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                            >
                                {round === SCENARIOS.length - 1 ? 'See Final Damage' : 'Next Scenario'}
                            </button>
                        </div>
                    )}

                </div>
            </div>

            {/* Visual Flair Background */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
                <div className="absolute top-20 left-10 text-9xl">0</div>
                <div className="absolute bottom-20 right-10 text-9xl">1</div>
            </div>
        </div>
    );
};

export default Activity3;
