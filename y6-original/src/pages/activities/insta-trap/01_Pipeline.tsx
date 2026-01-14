import React from 'react';
import { Database, Brain, Target, Lock, Play, ArrowRight } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const PipelineExplanation: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Parse step from URL, default to 0
    const currentStepIndex = parseInt(searchParams.get('step') || '0', 10);

    const PIPELINE_STEPS = [
        {
            id: 'collect',
            icon: Database,
            title: 'COLLECT',
            desc: 'The algorithm tracks your single click on that prank video.',
            activityTitle: 'Mission: Data Capture',
            activityPath: '/activity/8',
            color: 'bg-blue-600',
            text: 'text-blue-400',
            buttonTex: 'ENTER DATA LAB'
        },
        {
            id: 'crunch',
            icon: Brain,
            title: 'HOOK',
            desc: 'To keep you watching, it needs to never let you stop.',
            activityTitle: 'Mission: Engagement Design',
            activityPath: '/activity/9',
            color: 'bg-orange-600',
            text: 'text-orange-400',
            buttonTex: 'ENTER ADDICTION LAB'
        },
        {
            id: 'predict',
            icon: Target,
            title: 'MONETIZE',
            desc: 'Now that you are hooked, it sells your attention to advertisers.',
            activityTitle: 'Mission: Ad Targeting',
            activityPath: '/activity/10',
            color: 'bg-green-600',
            text: 'text-green-400',
            buttonTex: 'ENTER AD LAB'
        },
        {
            id: 'freeze',
            icon: Lock,
            title: 'IMPACT',
            desc: 'The "Ghost Protocol" creates an echo chamber. You only see what it thinks you like.',
            activityTitle: 'Mission: Fairness Test',
            activityPath: '/activity/11',
            color: 'bg-purple-600',
            text: 'text-purple-400',
            buttonTex: 'RUN IMPACT ANALYSIS'
        },
        {
            id: 'serve',
            icon: Play,
            title: 'BUILD',
            desc: 'You have seen the parts. Now rewrite the whole system.',
            activityTitle: 'Final Mission: The Architect',
            activityPath: '/activity/12',
            color: 'bg-red-600',
            text: 'text-red-400',
            buttonTex: 'ENTER MAIN STUDIO'
        }
    ];

    const currentPipeline = PIPELINE_STEPS[Math.min(currentStepIndex, 4)];

    // Ensure we don't go out of bounds visually
    const visualStep = Math.min(currentStepIndex, 4);

    return (
        <div className="h-full bg-slate-950 text-white p-6 overflow-y-auto flex flex-col">
            {/* Progress Header */}
            <div className="max-w-4xl mx-auto w-full mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-xl font-bold uppercase tracking-widest text-slate-400">
                        Pipeline Stage <span className="text-white">{visualStep + 1}/5</span>
                    </h1>
                </div>

                {/* Progress Bar */}
                <div className="flex gap-2 h-2">
                    {PIPELINE_STEPS.map((step, i) => (
                        <div
                            key={step.id}
                            className={`flex-1 rounded-full transition-all duration-500 
                                ${i < currentStepIndex ? step.color : i === currentStepIndex ? 'bg-white animate-pulse' : 'bg-slate-800'}
                            `}
                        />
                    ))}
                </div>
            </div>

            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col items-center justify-center">

                <div className="bg-slate-900 border border-slate-700 rounded-3xl p-12 w-full shadow-2xl relative overflow-hidden">
                    {/* Background decoration */}
                    <div className={`absolute top-0 right-0 w-64 h-64 ${currentPipeline.color} opacity-10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2`}></div>

                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">

                        {/* Left: Concept */}
                        <div className="flex-1 text-center md:text-left space-y-6">
                            <div className={`${currentPipeline.color} w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg mx-auto md:mx-0`}>
                                <currentPipeline.icon size={40} className="text-white" />
                            </div>

                            <div>
                                <h2 className={`text-5xl font-black uppercase italic tracking-tighter mb-4 ${currentPipeline.text}`}>
                                    {currentPipeline.title}
                                </h2>
                                <p className="text-xl text-slate-300 leading-relaxed font-medium">
                                    {currentPipeline.desc}
                                </p>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="hidden md:block w-px h-32 bg-slate-800"></div>

                        {/* Right: Action */}
                        <div className="flex-1 flex flex-col items-center gap-6">
                            <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
                                Next Assignment
                            </div>

                            <button
                                onClick={() => navigate(currentPipeline.activityPath)}
                                className={`
                                    w-full py-6 px-8 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-xl group
                                    ${currentPipeline.color} hover:brightness-110
                                `}
                            >
                                <span>{currentPipeline.buttonTex}</span>
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </button>

                            <p className="text-xs text-slate-400 text-center max-w-xs">
                                Enter the lab to experiment with this part of the algorithm code.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
