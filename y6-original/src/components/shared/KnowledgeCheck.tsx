import React, { useState } from 'react';
import { CheckCircle, XCircle, Brain } from 'lucide-react';

interface Question {
    id: number;
    text: string;
    options: string[];
    correctIndex: number;
}

interface KnowledgeCheckProps {
    title?: string;
    questions: Question[];
    onComplete: () => void;
    isOpen: boolean;
}

const KnowledgeCheck: React.FC<KnowledgeCheckProps> = ({ title = "Quick Check", questions, onComplete, isOpen }) => {
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);

    if (!isOpen) return null;

    const currentQuestion = questions[currentQuestionIdx];

    const handleOptionSelect = (idx: number) => {
        if (showFeedback) return;
        setSelectedOption(idx);
    };

    const handleSubmit = () => {
        if (selectedOption === null) return;

        const correct = selectedOption === currentQuestion.correctIndex;
        setIsCorrect(correct);
        setShowFeedback(true);

        if (correct) {
            setTimeout(() => {
                if (currentQuestionIdx < questions.length - 1) {
                    setCurrentQuestionIdx(prev => prev + 1);
                    setSelectedOption(null);
                    setIsCorrect(null);
                    setShowFeedback(false);
                } else {
                    onComplete();
                }
            }, 1500); // Wait 1.5s before moving on
        } else {
            // Keep specific feedback shown
        }
    };

    const handleRetry = () => {
        setSelectedOption(null);
        setIsCorrect(null);
        setShowFeedback(false);
    };

    return (
        <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col">
                {/* Header */}
                <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center gap-3">
                    <div className="bg-indigo-500/20 p-2 rounded-lg">
                        <Brain className="text-indigo-400" size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">{title}</h2>
                        <div className="flex gap-1 mt-1">
                            {questions.map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1.5 w-6 rounded-full transition-colors ${i === currentQuestionIdx ? 'bg-indigo-500' : i < currentQuestionIdx ? 'bg-green-500' : 'bg-slate-700'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-6">
                    <p className="text-lg text-slate-200 font-medium leading-relaxed">
                        {currentQuestion.text}
                    </p>

                    <div className="space-y-3">
                        {currentQuestion.options.map((option, idx) => {
                            let stateStyles = "border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-indigo-500 text-slate-300";

                            if (selectedOption === idx) {
                                stateStyles = "border-indigo-500 bg-indigo-500/20 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]";
                            }

                            if (showFeedback) {
                                if (idx === currentQuestion.correctIndex) {
                                    stateStyles = "border-green-500 bg-green-500/20 text-green-100";
                                } else if (selectedOption === idx && !isCorrect) {
                                    stateStyles = "border-red-500 bg-red-500/20 text-red-100";
                                } else {
                                    stateStyles = "opacity-50 border-slate-800 bg-slate-900";
                                }
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionSelect(idx)}
                                    disabled={showFeedback}
                                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${stateStyles}`}
                                >
                                    <span>{option}</span>
                                    {showFeedback && idx === currentQuestion.correctIndex && <CheckCircle size={20} className="text-green-400" />}
                                    {showFeedback && selectedOption === idx && !isCorrect && idx === selectedOption && <XCircle size={20} className="text-red-400" />}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-800 bg-slate-950/50 flex justify-end">
                    {!showFeedback && (
                        <button
                            onClick={handleSubmit}
                            disabled={selectedOption === null}
                            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${selectedOption !== null ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
                        >
                            Check Answer
                        </button>
                    )}

                    {showFeedback && !isCorrect && (
                        <button
                            onClick={handleRetry}
                            className="px-8 py-3 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-white transition-all"
                        >
                            Try Again
                        </button>
                    )}

                    {showFeedback && isCorrect && (
                        <div className="flex items-center gap-2 text-green-400 font-bold animate-pulse">
                            Correct! Moving on...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default KnowledgeCheck;
