import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Circle, MousePointer2, AlertTriangle, ArrowRight, Brain, Lock, Eye, ChevronDown, ChevronUp, ChevronRight, ArrowLeft } from 'lucide-react';
import { GlitchText } from '../components/effects/GlitchText';

interface LessonData {
    id: string;
    title: string;
    subtitle: string;
    color: string;
    bgColor: string;
    path: string;
    tag: string;
    icon: React.ReactNode;
    activities: { path: string; label: string }[];
}

const lessons: LessonData[] = [
    {
        id: 'l1',
        title: 'Enter The Loop',
        subtitle: 'See how just 5 clicks can trap you in a bubble where you only see what the app wants.',
        color: 'blue',
        bgColor: 'bg-blue-600',
        path: '/intro',
        tag: 'The Trap',
        icon: <MousePointer2 size={200} strokeWidth={1} />,
        activities: [
            { path: '/intro', label: 'Intro: Jamie\'s Story' },
            { path: '/activity/1', label: '1. Collect - Interest Graph' },
            { path: '/activity/2', label: '2. Crunch - Data Analysis' },
            { path: '/activity/3', label: '3. Predict - Prediction Engine' },
            { path: '/activity/4', label: '4. Store - Profile Freeze' },
            { path: '/activity/5', label: '5. Serve - The Serving Game' },
            { path: '/activity/6', label: '6. Correct - Long Road Back' },
        ],
    },
    {
        id: 'l2',
        title: 'You Are The Product',
        subtitle: 'Warning! Your face and eyes are being watched. How much can the app tell?',
        color: 'red',
        bgColor: 'bg-gradient-to-br from-red-600 to-orange-600',
        path: '/lesson2/briefing',
        tag: 'The Switch',
        icon: <Brain size={200} strokeWidth={1} />,
        activities: [
            { path: '/lesson2/briefing', label: 'Briefing: Mission Overview' },
            { path: '/station-1', label: 'Station 1: The Profiler (Face)' },
            { path: '/station-2', label: 'Station 2: The Spy (Eyes)' },
            { path: '/station-3', label: 'Station 3: The Trojan Horse' },
            { path: '/activity/final-reflection', label: 'Final Reflection' },
        ],
    },
];

const Landing: React.FC = () => {
    const navigate = useNavigate();
    const [hoveredSection, setHoveredSection] = useState<'NONE' | 'LESSON1' | 'LESSON2'>('NONE');
    const [teacherMode, setTeacherMode] = useState(false);
    const [expandedLesson, setExpandedLesson] = useState<string | null>(null);

    return (
        <div className="min-h-screen bg-slate-950 text-white relative overflow-auto font-sans selection:bg-purple-500/30">
            {/* Background Effects */}
            <div className="fixed inset-0 z-0">
                <div className={`absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-900/20 to-transparent transition-opacity duration-700 ${hoveredSection === 'LESSON2' ? 'opacity-20' : 'opacity-100'}`} />
                <div className={`absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-900/20 to-transparent transition-opacity duration-700 ${hoveredSection === 'LESSON1' ? 'opacity-20' : 'opacity-100'}`} />
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <main className="relative z-10 flex flex-col items-center p-6 lg:p-12">
                <div className="w-full max-w-5xl flex justify-between items-center mb-12 relative z-[100]">
                    <button
                        onClick={() => window.location.href = '/'}
                        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-all shadow-xl"
                    >
                        <ArrowLeft size={16} />
                        Teacher Hub
                    </button>

                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/teacher/deck')}
                            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold bg-indigo-600/20 border border-indigo-500/50 text-indigo-400 hover:bg-indigo-600/30 transition-all shadow-lg shadow-indigo-500/10"
                        >
                            📊 Teacher Deck
                        </button>
                    </div>
                </div>


                {/* Header */}
                <header className="text-center mb-8 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-4 animate-fade-in">
                        <Circle size={8} className="text-green-500 animate-pulse" fill="currentColor" />
                        Learning about how apps really work
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none">
                        The Architect's <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-red-400">
                            <GlitchText speed={4000} enableShadows={true}>TRAP</GlitchText>
                        </span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto font-medium">
                        Find out how apps grab your attention and why they won't let go!
                    </p>

                    {/* MISSION BOX */}
                    <div className="bg-indigo-950/50 border-2 border-indigo-500 rounded-2xl p-6 max-w-lg mx-auto mt-6">
                        <p className="text-indigo-400 font-bold text-sm mb-2">🎯 YOUR MISSION</p>
                        <p className="text-white text-lg">
                            Discover how apps spy on you, guess what you like, and try to keep you scrolling forever!
                        </p>
                    </div>
                </header>

                {/* Teacher Mode Toggle */}
                <button
                    onClick={() => setTeacherMode(!teacherMode)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all mb-6 ${teacherMode
                        ? 'bg-indigo-600/20 border-2 border-indigo-500 text-indigo-400'
                        : 'bg-slate-900/50 border border-slate-700 text-slate-400 hover:border-slate-600'
                        }`}
                >
                    <Eye size={16} />
                    Teacher Mode {teacherMode ? 'ON' : 'OFF'}
                </button>

                {/* Teacher Guide Panel */}
                <AnimatePresence>
                    {teacherMode && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="w-full max-w-5xl mb-8 bg-indigo-900/20 border-2 border-indigo-500/50 rounded-3xl p-6"
                        >
                            <h3 className="text-lg font-bold text-indigo-400 mb-4">📚 Teacher Guide</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2 text-sm text-slate-300">
                                    <p><strong>Duration:</strong> 2-3 lessons (flexible)</p>
                                    <p><strong>L1 Pipeline:</strong> 45-60 min</p>
                                    <p><strong>L2 Biometrics:</strong> 45-60 min</p>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <p className="text-slate-300"><strong>Key Words:</strong></p>
                                    <p className="text-slate-400 text-xs">Algorithm (app brain), Interest Map, Secret Profile, Sneaky Tricks, Face Data, Opinion Bubble</p>
                                </div>
                            </div>
                            <div className="flex gap-4 mt-6">
                                <button
                                    onClick={() => navigate('/teacher/deck')}
                                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold text-sm transition-colors"
                                >
                                    📊 Open Teacher Deck
                                </button>
                                <button
                                    onClick={() => window.open(`${import.meta.env.BASE_URL}docs/teacher_guide_v2.md`, '_blank')}
                                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl font-bold text-sm transition-colors"
                                >
                                    📄 Full Guide (PDF)
                                </button>
                            </div>
                            <p className="text-xs text-amber-400 mt-4 text-center">
                                ⚠️ Biometric Stations require webcam permission. Check school policy first.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Lesson Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
                    {lessons.map((lesson, idx) => (
                        <div key={lesson.id}>
                            <motion.div
                                onHoverStart={() => setHoveredSection(idx === 0 ? 'LESSON1' : 'LESSON2')}
                                onHoverEnd={() => setHoveredSection('NONE')}
                                onClick={() => teacherMode
                                    ? setExpandedLesson(expandedLesson === lesson.id ? null : lesson.id)
                                    : navigate(lesson.path)
                                }
                                className={`group relative h-80 lg:h-96 bg-slate-900/50 hover:bg-${lesson.color}-950/30 border border-slate-800 hover:border-${lesson.color}-500/50 rounded-[2.5rem] p-8 lg:p-10 cursor-pointer overflow-hidden transition-all duration-500 flex flex-col justify-between`}
                                whileHover={{ scale: 1.02, y: -5 }}
                            >
                                {/* Background Deco */}
                                <div className={`absolute -right-10 -top-10 text-${lesson.color}-900/20 group-hover:text-${lesson.color}-600/20 transition-colors duration-500`}>
                                    {lesson.icon}
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <div className="flex justify-between items-start">
                                        <div className={`${lesson.bgColor} w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-${lesson.color}-900/40`}>
                                            {idx + 1}
                                        </div>
                                        <div className={`px-3 py-1 bg-${lesson.color}-900/30 border border-${lesson.color}-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-${lesson.color}-300`}>
                                            {lesson.tag}
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className={`text-3xl lg:text-4xl font-black uppercase italic tracking-tight mb-2 group-hover:text-${lesson.color}-200 transition-colors`}>
                                            {lesson.title}
                                        </h2>
                                        <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs group-hover:text-slate-300 transition-colors">
                                            {lesson.subtitle}
                                        </p>
                                    </div>
                                </div>

                                <div className={`flex items-center gap-2 text-${lesson.color}-500 font-bold uppercase text-xs tracking-widest group-hover:gap-4 transition-all`}>
                                    {teacherMode ? (
                                        <>
                                            {expandedLesson === lesson.id ? 'Collapse' : 'Expand Activities'}
                                            {expandedLesson === lesson.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                        </>
                                    ) : (
                                        <>Start Lesson <ArrowRight size={16} /></>
                                    )}
                                </div>
                            </motion.div>

                            {/* Expanded Activity List (Teacher Mode) */}
                            <AnimatePresence>
                                {teacherMode && expandedLesson === lesson.id && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="bg-slate-900/80 border border-slate-700 border-t-0 rounded-b-2xl p-4 -mt-6"
                                    >
                                        {lesson.activities.map((activity, j) => (
                                            <button
                                                key={activity.path}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(activity.path);
                                                }}
                                                className={`flex items-center gap-3 w-full p-3 text-left hover:bg-slate-800 rounded-lg transition-colors ${j < lesson.activities.length - 1 ? 'border-b border-slate-700' : ''
                                                    }`}
                                            >
                                                <ChevronRight size={16} className={`text-${lesson.color}-500`} />
                                                <span className="text-sm text-slate-300">{activity.label}</span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>



                {/* Footer Info */}
                <div className="mt-8 flex gap-8 text-slate-500 text-[10px] font-mono uppercase tracking-widest opacity-50">
                    <span className="flex items-center gap-2"><Lock size={12} /> Local Storage Only</span>
                    <span className="flex items-center gap-2"><AlertTriangle size={12} /> Educational Simulation</span>
                </div>
            </main>
        </div>
    );
};

export default Landing;
