import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ChevronLeft } from 'lucide-react';

interface LessonStep {
    path: string;
    label: string;
}

interface ProgressNavProps {
    lessonTitle: string;
    steps: LessonStep[];
    completedSteps: string[];
}

const ProgressNav: React.FC<ProgressNavProps> = ({ lessonTitle, steps, completedSteps }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const currentIndex = steps.findIndex(step => location.pathname.includes(step.path));

    const handleStepClick = (stepPath: string, index: number) => {
        if (index <= currentIndex) {
            navigate(stepPath);
            return;
        }

        const prevStepPath = steps[index - 1]?.path;
        if (completedSteps.includes(prevStepPath) || index <= completedSteps.length) {
            navigate(stepPath);
        }
    };

    return (
        <header className="flex items-stretch h-10 min-h-[40px] bg-[#0094a8] shadow-sm select-none font-sans shrink-0">
            <div className="flex items-center px-4 gap-2">
                <button
                    onClick={() => navigate('/')}
                    className="p-1 hover:bg-white/10 rounded transition-colors text-white"
                >
                    <Home size={14} />
                </button>
                <div className="h-3 w-[1px] bg-white/30" />
                <h1 className="text-white font-bold text-[11px] uppercase tracking-wide truncate max-w-[120px]">
                    {lessonTitle}
                </h1>
            </div>

            <div className="flex-1 flex items-center justify-end pr-1">
                <div className="bg-[#e7e8ea] h-8 flex items-center px-1.5 rounded-l-md">
                    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[40vw]">
                        {steps.map((step, index) => {
                            const isActive = index === currentIndex;
                            const isCompleted = completedSteps.includes(step.path) || index < currentIndex;
                            const isLocked = index > currentIndex && !isCompleted && !completedSteps.includes(steps[index - 1]?.path);

                            return (
                                <button
                                    key={step.path}
                                    disabled={isLocked}
                                    onClick={() => handleStepClick(step.path, index)}
                                    className={`
                                        relative flex items-center justify-center
                                        w-6 h-6 rounded-full text-[10px] font-bold transition-all
                                        ${isActive ? 'bg-white border-2 border-slate-400 text-slate-700 z-10 scale-105 shadow-sm' : ''}
                                        ${!isActive && isCompleted ? 'bg-[#00adbc] text-white border-0' : ''}
                                        ${!isActive && !isCompleted && !isLocked ? 'bg-white border border-slate-300 text-slate-400' : ''}
                                        ${isLocked ? 'bg-slate-200 text-slate-300 cursor-not-allowed opacity-50 border-0' : ''}
                                    `}
                                >
                                    {isActive ? step.label : isCompleted ? <div className="w-2 h-2 bg-white rounded-full" /> : step.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-[#e7e8ea] h-8 flex items-center px-1 border-l border-white/20 rounded-r-md">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-0.5 hover:bg-black/5 rounded text-slate-500"
                    >
                        <ChevronLeft size={14} />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default ProgressNav;
