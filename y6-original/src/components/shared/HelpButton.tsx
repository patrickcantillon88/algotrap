import React, { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const HELP_CONTENT: Record<string, { title: string, text: string }> = {
    '/activity/1': {
        title: "The Footprint Tracker",
        text: "Every tap leaves a mark. Notice how the 'beach' fills up? This represents how permanent your digital actions are."
    },
    '/activity/2': {
        title: "The Tally Counter",
        text: "The algorithm takes a tiny piece of data (one prank video) and assumes it represents ALL of you (100% Pranks). Is that fair?"
    },
    '/activity/3': {
        title: "The Stereotype Machine",
        text: "Based on that one data point, the system has now labeled you. Watch how confident the machine is, even though it's wrong."
    },
    '/activity/4': {
        title: "The Freeze",
        text: "Algorithms prioritize speed over accuracy. Freezing your profile makes the app faster, but it traps you in a 'filter bubble'."
    },
    '/activity/5': {
        title: "The Escape",
        text: "Try to break out of the bubble. Notice how much harder it is to change the algorithm's mind than it was to set it?"
    },
    '/activity/6': {
        title: "The Correction",
        text: "You face a hard choice: spend hours fixing the data manually, or wipe everything and lose your memories. Real users face this every day."
    }
};

const HelpButton: React.FC = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    // Exact match or base path match
    const content = HELP_CONTENT[location.pathname];

    if (!content) return null;

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-4 right-4 z-50 bg-white text-slate-400 hover:text-blue-600 p-3 rounded-full shadow-lg border border-slate-200 transition-all hover:scale-110"
            >
                <HelpCircle size={24} />
            </button>

            {open && (
                <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
                    <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl animate-slide-up relative">
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute top-4 right-4 text-slate-300 hover:text-slate-600"
                        >
                            <X size={20} />
                        </button>

                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                            <HelpCircle size={24} />
                        </div>

                        <h3 className="text-xl font-black text-slate-900 mb-2">{content.title}</h3>
                        <p className="text-slate-600 leading-relaxed text-sm">
                            {content.text}
                        </p>

                        <button
                            onClick={() => setOpen(false)}
                            className="mt-6 w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-xl transition-colors"
                        >
                            GOT IT
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default HelpButton;
