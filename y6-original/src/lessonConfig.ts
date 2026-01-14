export interface LessonStep {
    path: string;
    label: string;
}

export interface LessonConfig {
    id: string;
    title: string;
    steps: LessonStep[];
}

export const Y6_ORIGINAL_LESSONS: LessonConfig[] = [
    {
        id: 'lesson1',
        title: 'Lesson 1: The AI Pipeline',
        steps: [
            { path: '/intro', label: 'i' },
            { path: '/activity/1', label: '1' },
            { path: '/activity/2', label: '2' },
            { path: '/activity/3', label: '3' },
            { path: '/activity/4', label: '4' },
            { path: '/activity/5', label: '5' },
            { path: '/activity/6', label: '6' },
        ],
    },
    {
        id: 'lesson2',
        title: 'Lesson 2: Architect Labs',
        steps: [
            { path: '/activity/7', label: '7' },
            { path: '/activity/pipeline', label: 'p' },
            { path: '/activity/8', label: '8' },
            { path: '/activity/9', label: '9' },
            { path: '/activity/10', label: '10' },
            { path: '/activity/11', label: '11' },
            { path: '/activity/12', label: '12' },
        ],
    },
    {
        id: 'lesson3',
        title: 'Lesson 3: Biometric Stations',
        steps: [
            { path: '/station-1', label: 'S1' },
            { path: '/station-2', label: 'S2' },
            { path: '/station-3', label: 'S3' },
            { path: '/activity/final-reflection', label: 'r' },
        ],
    },
];
