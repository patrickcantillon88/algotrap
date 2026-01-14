
import React from 'react';
import { Target, TrendingUp, Shield, Zap, Lock, Grid } from 'lucide-react';
import { GlitchText } from '../../../components/effects/GlitchText';
import { Noise } from '../../../components/effects/Noise';

interface LayoutProps {
    title: string;
    subtitle: string;
    currentStation: number; // 7 to 12
    children: React.ReactNode;
    color?: string;
}

export const InstaTrapLayout = ({ currentStation, children, color = 'bg-slate-900' }: LayoutProps) => {
    // Map station number to progress index (0-5) for Activity 7-12
    const progressIndex = currentStation - 7;
    const steps = [
        { label: 'Mission', icon: Target },     // 7
        { label: 'Capture', icon: Lock },       // 8
        { label: 'Hook', icon: Zap },           // 9
        { label: 'Monetize', icon: TrendingUp },// 10
        { label: 'Fairness', icon: Shield },    // 11
        { label: 'Studio', icon: Grid },        // 12
    ];

    return (
        <div className={`h-full flex flex-col ${color} text-white font-sans overflow-hidden`}>
            {/* HEADER */}
            <header className="h-12 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between px-3 shrink-0 z-20 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg shadow-lg">
                        <Grid size={16} className="text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-sm leading-none tracking-tight">
                            <GlitchText speed={4000} enableShadows={false}>InstaTrap</GlitchText> <span className="text-indigo-400">HQ</span>
                        </h1>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider">Architect Redesign Lab</span>
                    </div>
                </div>

                {/* PROGRESS STEPS */}
                <div className="hidden md:flex items-center gap-1">
                    {steps.map((step, i) => {
                        const isActive = i === progressIndex;
                        const isDone = i < progressIndex;
                        return (
                            <div key={i} className="flex items-center">
                                <div className={`
                                    flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold transition-all
                                    ${isActive ? 'bg-indigo-600 text-white shadow-lg scale-105' : ''}
                                    ${isDone ? 'text-indigo-400' : ''}
                                    ${!isActive && !isDone ? 'text-slate-600' : ''}
                                `}>
                                    <step.icon size={12} />
                                    <span className={!isActive ? 'hidden xl:inline' : ''}>{step.label}</span>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`w-3 h-0.5 mx-0.5 ${isDone ? 'bg-indigo-900' : 'bg-slate-800'}`}></div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2">
                    {/* GLOBAL DEV TOOLS */}
                    <div className="relative group block">
                        <select
                            onChange={(e) => {
                                if (e.target.value) {
                                    window.location.href = e.target.value;
                                }
                            }}
                            className="bg-slate-900 text-slate-500 text-[9px] font-bold uppercase py-1 pl-2 pr-5 rounded border border-slate-800 hover:border-slate-600 focus:outline-none appearance-none cursor-pointer hover:text-white transition-colors"
                            defaultValue=""
                        >
                            <option value="" disabled>🛠️ Skip To...</option>
                            <option value="/activity/8">Capture</option>
                            <option value="/activity/9">Engage</option>
                            <option value="/activity/10">Monetize</option>
                            <option value="/activity/11">Fairness</option>
                            <option value="/activity/12">Studio</option>
                        </select>
                        <div className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600">
                            ▼
                        </div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-500">
                        ACT-{currentStation} / 12
                    </div>
                </div>
            </header>

            {/* CONTENT */}
            <div className="flex-1 overflow-y-auto relative">
                <Noise patternAlpha={6} patternRefreshInterval={5} />
                {children}
            </div>
        </div>
    );
};
