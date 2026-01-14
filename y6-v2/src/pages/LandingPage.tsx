import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Play, Eye, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

interface LessonProps {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    path: string;
    activities: { path: string; label: string }[];
    locked?: boolean;
    extension?: boolean;
}

const lessons: LessonProps[] = [
    {
        id: 'l1',
        title: 'Lesson 1: How Apps Learn About You',
        subtitle: 'Discover how apps collect info, guess what you like, and show you stuff',
        icon: '⚙️',
        color: '#6366f1',
        path: '/l1',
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
        title: 'Lesson 2: Build Your Own App',
        subtitle: 'Create your own algorithm and see if you can be fair AND make money',
        icon: '🔬',
        color: '#22c55e',
        path: '/l2',
        activities: [
            { path: '/activity/7', label: '7. Intro Mission' },
            { path: '/activity/pipeline', label: 'Pipeline Map' },
            { path: '/activity/8', label: '8. Capture Lab' },
            { path: '/activity/9', label: '9. Hook Lab (Engagement)' },
            { path: '/activity/10', label: '10. Monetize Lab' },
            { path: '/activity/11', label: '11. Ethics Lab' },
            { path: '/activity/12', label: '12. Builder Studio' },
        ],
    },
    {
        id: 'l3',
        title: 'Lesson 3: Watch It Watch You',
        subtitle: 'See how apps can track your face, eyes, and movements',
        icon: '👁️',
        color: '#f59e0b',
        path: '/l3',
        extension: true,
        activities: [
            { path: '/station-1', label: 'Station 1: The Profiler (Face)' },
            { path: '/station-2', label: 'Station 2: The Spy (Eyes)' },
            { path: '/station-3', label: 'Station 3: The Trojan Horse' },
        ],
    },
    {
        id: 'reflection',
        title: 'What Did You Learn?',
        subtitle: 'Think about what you discovered and what you\'ll do differently',
        icon: '📝',
        color: '#8b5cf6',
        path: '/activity/final-reflection',
        activities: [
            { path: '/summary', label: 'Summary' },
            { path: '/activity/final-reflection', label: 'Final Reflection' },
        ],
    },
];

export const LandingPage = () => {
    const navigate = useNavigate();
    const [expandedLesson, setExpandedLesson] = useState<string | null>(null);
    const [teacherMode, setTeacherMode] = useState(false);

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
            color: '#f8fafc',
            padding: 24,
        }}>
            <div style={{
                maxWidth: 700,
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
            }}>
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <button
                            onClick={() => window.location.href = '/'}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                padding: '8px 16px',
                                background: '#334155',
                                border: '1px solid #475569',
                                borderRadius: 20,
                                color: '#e2e8f0',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                            }}
                        >
                            <ArrowLeft size={16} />
                            Teacher Hub
                        </button>

                        <div style={{ display: 'flex', gap: 8 }}>
                            <button
                                onClick={() => navigate('/teacher/deck')}
                                style={{
                                    padding: '8px 16px',
                                    background: 'rgba(99,102,241,0.1)',
                                    border: '1px solid #6366f1',
                                    borderRadius: 20,
                                    color: '#818cf8',
                                    fontSize: '0.8rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 6,
                                }}
                            >
                                📊 Deck
                            </button>
                            <button
                                onClick={() => navigate('/summary')}
                                style={{
                                    padding: '8px 16px',
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid #475569',
                                    borderRadius: 20,
                                    color: '#94a3b8',
                                    fontSize: '0.8rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 6,
                                }}
                            >
                                📝 Summary
                            </button>
                        </div>
                    </div>
                </div>

                {/* Header */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', duration: 1 }}
                    style={{
                        width: 120,
                        height: 120,
                        background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                        borderRadius: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                        marginTop: 40,
                    }}
                >
                    <span style={{ fontSize: 56 }}>🎯</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{ fontSize: '2rem', margin: 0 }}
                >
                    Algo Trap: Year 6 v2
                </motion.h1>

                {/* MISSION STATEMENT */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    style={{
                        background: 'rgba(99,102,241,0.1)',
                        border: '2px solid #6366f1',
                        borderRadius: 16,
                        padding: 20,
                        textAlign: 'center',
                        maxWidth: 500
                    }}
                >
                    <p style={{ fontSize: '0.9rem', color: '#818cf8', margin: '0 0 8px', fontWeight: 700 }}>🎯 YOUR MISSION</p>
                    <p style={{ color: '#e2e8f0', margin: 0, fontSize: '1.1rem', lineHeight: 1.6 }}>
                        Find out how apps spy on you, guess what you like, and try to keep you scrolling forever!
                    </p>
                </motion.div>

                {/* Teacher Mode Toggle */}
                <button
                    onClick={() => setTeacherMode(!teacherMode)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 16px',
                        background: teacherMode ? 'rgba(99,102,241,0.2)' : 'transparent',
                        border: teacherMode ? '1px solid #6366f1' : '1px solid #475569',
                        borderRadius: 20,
                        color: teacherMode ? '#818cf8' : '#64748b',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                    }}
                >
                    <Eye size={16} />
                    Teacher Mode {teacherMode ? 'ON' : 'OFF'}
                </button>

                {/* Teacher Guide Panel (when Teacher Mode ON) */}
                <AnimatePresence>
                    {teacherMode && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            style={{
                                width: '100%',
                                background: 'rgba(99,102,241,0.1)',
                                border: '1px solid #6366f1',
                                borderRadius: 16,
                                padding: 20,
                            }}
                        >
                            <h3 style={{ fontSize: '1rem', margin: '0 0 12px', color: '#818cf8' }}>📚 Teacher Guide</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: '0 0 8px' }}><strong>Duration:</strong> 2-3 lessons</p>
                                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}><strong>L1 Pipeline:</strong> 45-60 min</p>
                                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}><strong>L2 Architect:</strong> 45-60 min</p>
                                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}><strong>L3 Biometrics:</strong> 20-30 min</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: '0 0 8px' }}><strong>Key Words:</strong></p>
                                    <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>Algorithm (app brain), Interest Map, Secret Profile, Sneaky Tricks, Face Data, Opinion Bubble</p>
                                </div>
                            </div>
                            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                                <button onClick={() => navigate('/teacher/deck')} style={{ flex: 1, padding: '8px 12px', background: '#6366f1', border: 'none', borderRadius: 8, color: 'white', fontSize: '0.8rem', cursor: 'pointer' }}>
                                    📊 Open Teacher Deck
                                </button>
                                <button onClick={() => window.open(`${import.meta.env.BASE_URL}docs/teacher_guide_v2.md`, '_blank')} style={{ flex: 1, padding: '8px 12px', background: '#334155', border: '1px solid #475569', borderRadius: 8, color: '#e2e8f0', fontSize: '0.8rem', cursor: 'pointer' }}>
                                    📄 Full Guide (PDF)
                                </button>
                            </div>
                            <p style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 12, marginBottom: 0, textAlign: 'center' }}>
                                ⚠️ Biometric Stations require webcam permission. Check school policy first.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Lesson Cards */}
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
                    {lessons.map((lesson, i) => (
                        <motion.div
                            key={lesson.id}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + i * 0.1 }}
                        >
                            <button
                                onClick={() => teacherMode
                                    ? setExpandedLesson(expandedLesson === lesson.id ? null : lesson.id)
                                    : navigate(lesson.activities[0].path)
                                }
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 16,
                                    background: '#334155',
                                    border: lesson.extension ? '1px dashed #475569' : '1px solid #475569',
                                    borderRadius: 16,
                                    padding: 20,
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    color: '#f8fafc',
                                }}
                            >
                                <div style={{
                                    width: 56,
                                    height: 56,
                                    background: `${lesson.color}20`,
                                    borderRadius: 14,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 28,
                                    flexShrink: 0,
                                }}>
                                    {lesson.icon}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        marginBottom: 4,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 8,
                                    }}>
                                        {lesson.title}
                                        {lesson.extension && (
                                            <span style={{
                                                fontSize: '0.6rem',
                                                background: lesson.color,
                                                color: 'white',
                                                padding: '2px 6px',
                                                borderRadius: 6,
                                                fontWeight: 600,
                                            }}>
                                                ADVANCED
                                            </span>
                                        )}
                                    </div>
                                    <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                                        {lesson.subtitle}
                                    </div>
                                </div>
                                {teacherMode ? (
                                    expandedLesson === lesson.id ? <ChevronUp size={20} color="#64748b" /> : <ChevronDown size={20} color="#64748b" />
                                ) : (
                                    <Play size={20} color="#64748b" />
                                )}
                            </button>

                            {/* Expanded Activity List (Teacher Mode) */}
                            <AnimatePresence>
                                {teacherMode && expandedLesson === lesson.id && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        style={{
                                            background: '#1e293b',
                                            border: '1px solid #334155',
                                            borderTop: 'none',
                                            borderRadius: '0 0 16px 16px',
                                            padding: 16,
                                            marginTop: -12,
                                        }}
                                    >
                                        {lesson.activities.map((activity, j) => (
                                            <button
                                                key={activity.path}
                                                onClick={() => navigate(activity.path)}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 12,
                                                    width: '100%',
                                                    padding: '12px 16px',
                                                    background: 'transparent',
                                                    border: 'none',
                                                    borderBottom: j < lesson.activities.length - 1 ? '1px solid #334155' : 'none',
                                                    color: '#e2e8f0',
                                                    fontSize: '0.9rem',
                                                    cursor: 'pointer',
                                                    textAlign: 'left',
                                                }}
                                            >
                                                <ChevronRight size={16} color={lesson.color} />
                                                {activity.label}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default LandingPage;
