import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import ProgressNav from './shared/ProgressNav';
import { Y6_V2_LESSONS } from '../lessonConfig';
import HelpButton from './shared/HelpButton';

const Layout: React.FC = () => {
    const location = useLocation();
    const [completedSteps, setCompletedSteps] = useState<string[]>([]);
    const { isNavigationLocked } = useSession();

    // Find current lesson configuration
    const currentLesson = Y6_V2_LESSONS.find(lesson =>
        lesson.steps.some(step => location.pathname.includes(step.path))
    );

    useEffect(() => {
        const savedProgress = localStorage.getItem('algotrap_y6_progress');
        if (savedProgress) {
            setCompletedSteps(JSON.parse(savedProgress));
        }
    }, []);

    useEffect(() => {
        if (currentLesson) {
            const currentPath = location.pathname.split('?')[0];
            if (!completedSteps.includes(currentPath)) {
                const updated = [...completedSteps, currentPath];
                setCompletedSteps(updated);
                localStorage.setItem('algotrap_y6_progress', JSON.stringify(updated));
            }
        }
    }, [location.pathname, currentLesson]);

    // Enforce linear progression if in a lesson context
    const steps = currentLesson?.steps || [];
    const currentIndex = steps.findIndex(s => location.pathname.includes(s.path));

    if (currentIndex > 0 && !isNavigationLocked) {
        const prevStepPath = steps[currentIndex - 1].path;
        if (!completedSteps.includes(prevStepPath)) {
            // return <Navigate to={prevStepPath} replace />;
            // For Y6, we might want to be less strict or handle it via UI. 
            // The nav bar handles the disabling anyway.
        }
    }

    return (
        <div className="w-full h-screen flex items-center justify-center bg-slate-900 p-4 font-sans">
            {/* iPad Frame */}
            <div className="relative w-full max-w-[768px] h-full max-h-[1024px] bg-white rounded-[32px] overflow-hidden shadow-2xl border-[12px] border-slate-800 flex flex-col">

                {/* Code.org Style Navigation Header */}
                {currentLesson ? (
                    <ProgressNav
                        lessonTitle={currentLesson.title}
                        steps={currentLesson.steps}
                        completedSteps={completedSteps}
                    />
                ) : (
                    <div className="h-6 bg-slate-950 flex items-center justify-between px-6 text-[10px] mobile-status-bar text-white font-mono select-none z-50">
                        <span>9:41 AM</span>
                        <div className="flex gap-2">
                            <span>5G</span>
                            <span>100%</span>
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <div className="flex-1 relative overflow-hidden bg-neutral-light">
                    <HelpButton />
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Layout;
