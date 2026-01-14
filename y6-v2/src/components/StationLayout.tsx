import React from 'react';
import { Power, Scan, Eye, FileWarning } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlitchText } from './effects/GlitchText';
import { Noise } from './effects/Noise';

interface StationLayoutProps {
    stationNumber: 1 | 2 | 3;
    stationName: string;
    steps: { label: string; icon: LucideIcon }[];
    currentStep: number;
    children: React.ReactNode;
}

const STATION_THEMES = {
    1: { accent: 'indigo', label: 'THE PROFILER', tagline: 'Shadow Profile Division' },
    2: { accent: 'cyan', label: 'THE SPY', tagline: 'Attention Surveillance Unit' },
    3: { accent: 'red', label: 'THE TROJAN HORSE', tagline: 'Covert Data Extraction' },
};

export const StationLayout: React.FC<StationLayoutProps> = ({
    stationNumber,
    stationName,
    steps,
    currentStep,
    children,
}) => {
    const navigate = useNavigate();
    const theme = STATION_THEMES[stationNumber];

    return (
        <div className="h-full flex flex-col bg-slate-950 text-white font-inter overflow-hidden">
            {/* HEADER */}
            <header className="h-14 bg-black/50 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 z-20 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/')}
                        className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800 transition-colors"
                        title="Back to Home"
                    >
                        <Power size={18} className="text-slate-500" />
                    </button>
                    <div>
                        <h1 className="font-black text-sm tracking-widest uppercase text-white">
                            <GlitchText className={`text-${theme.accent}-400`} speed={3000} enableShadows={false}>{stationName}</GlitchText>
                        </h1>
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider font-mono">
                            {theme.tagline}
                        </span>
                    </div>
                </div>

                {/* PROGRESS STEPS */}
                <div className="hidden md:flex items-center gap-1">
                    {steps.map((step, i) => {
                        const isActive = i === currentStep;
                        const isDone = i < currentStep;
                        const StepIcon = step.icon;
                        return (
                            <div key={i} className="flex items-center">
                                <div
                                    className={`
                                        flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all
                                        ${isActive ? `bg-${theme.accent}-600 text-white shadow-lg scale-105` : ''}
                                        ${isDone ? `text-${theme.accent}-400` : ''}
                                        ${!isActive && !isDone ? 'text-slate-600' : ''}
                                    `}
                                >
                                    <StepIcon size={12} />
                                    <span className={!isActive ? 'hidden xl:inline' : ''}>{step.label}</span>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`w-4 h-0.5 mx-0.5 ${isDone ? `bg-${theme.accent}-800` : 'bg-slate-800'}`} />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                    PHASE {currentStep + 1} / {steps.length}
                </div>
            </header>

            {/* CONTENT */}
            <div className="flex-1 overflow-y-auto relative">
                <Noise patternAlpha={8} patternRefreshInterval={4} />

                {/* Tweak F: Technical Identifiers */}
                <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-700 pointer-events-none z-0">Ref: 12551a</div>
                <div className="absolute top-4 right-4 text-[10px] font-mono text-slate-700 pointer-events-none z-0">Sys: 110-63</div>
                <div className="absolute bottom-4 left-4 text-[10px] font-mono text-slate-700 pointer-events-none z-0">RPG 8314062</div>
                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-700 pointer-events-none z-0">Ver: 46.0.18.0</div>

                {children}
            </div>
        </div>
    );
};

// Default step configurations for each station
export const STATION_1_STEPS = [
    { label: 'Onboarding', icon: Power },
    { label: 'Calibration', icon: Scan },
    { label: 'The Feed', icon: Eye },
    { label: 'Audit', icon: FileWarning },
];

export const STATION_2_STEPS = [
    { label: 'Briefing', icon: Power },
    { label: 'Calibration', icon: Scan },
    { label: 'The Game', icon: Eye },
    { label: 'Debrief', icon: FileWarning },
];

export const STATION_3_STEPS = [
    { label: 'The Pitch', icon: Power },
    { label: 'The Game', icon: Eye },
    { label: 'The Quiz', icon: Scan },
    { label: 'The Reveal', icon: FileWarning },
];
