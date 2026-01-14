import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Circle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const STEPS = [
    { label: 'Collect', path: '/activity/1' },
    { label: 'Crunch', path: '/activity/2' },
    { label: 'Predict', path: '/activity/3' },
    { label: 'Store', path: '/activity/4' },
    { label: 'Serve', path: '/activity/5' },
    { label: 'Correct', path: '/activity/6' },
];

const ProgressTracker: React.FC = () => {
    const [expanded, setExpanded] = useState(false);
    const location = useLocation();

    // Determine current step index
    const currentStepIndex = STEPS.findIndex(s => location.pathname.includes(s.path));

    // Don't show on home or stations if not desired, or ensure strictly activity based
    if (!location.pathname.includes('/activity/')) return null;

    return (
        <div className="fixed top-20 left-4 z-50">
            <button
                onClick={() => setExpanded(!expanded)}
                className="bg-white/90 backdrop-blur shadow-lg border border-slate-200 rounded-lg p-2 flex items-center gap-2 hover:bg-white transition-all"
            >
                <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase text-slate-500 tracking-wider">Pipeline</span>
                    <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        {currentStepIndex >= 0 ? `${currentStepIndex + 1}/${STEPS.length}` : 'Start'}
                    </span>
                </div>
                {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {expanded && (
                <div className="absolute top-full mt-2 left-0 w-48 bg-white/95 backdrop-blur shadow-xl border border-slate-200 rounded-xl p-3 animate-slide-up origin-top-left">
                    <div className="space-y-2">
                        {STEPS.map((step, i) => {
                            const isCompleted = i < currentStepIndex;
                            const isCurrent = i === currentStepIndex;

                            return (
                                <div key={step.path} className={`flex items-center gap-2 text-xs font-bold ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-slate-400'}`}>
                                    {isCompleted ? <CheckCircle size={14} /> : isCurrent ? <div className="w-3.5 h-3.5 rounded-full border-2 border-blue-600 animate-pulse" /> : <Circle size={14} />}
                                    <span>{step.label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProgressTracker;
