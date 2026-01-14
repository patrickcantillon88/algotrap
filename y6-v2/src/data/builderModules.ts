import type { AlgorithmModule } from '../types/builder';

export const BUILDER_MODULES: AlgorithmModule[] = [
    // --- 1. DATA CAPTURE (The Bait) ---
    {
        id: 'capture_quiz',
        type: 'CAPTURE',
        label: 'Personality Quiz',
        description: 'Captures deep psychographic data.',
        iconName: 'FileQuestion',
        revenueImpact: 8,
        happinessImpact: 0,
        retentionImpact: 5,
        ethicalScore: -15,
        simulationType: 'QUIZ'
    },
    {
        id: 'capture_click',
        type: 'CAPTURE',
        label: 'Click Tracking',
        description: 'Silent tracker that records every tap and scroll.',
        iconName: 'MousePointerClick',
        revenueImpact: 5,
        happinessImpact: 0,
        retentionImpact: 0,
        ethicalScore: -5,
        simulationType: 'NONE' // Basic tracking
    },

    // --- 2. ENGAGEMENT HOOKS (The Trap) ---
    {
        id: 'hook_scroll',
        type: 'ENGAGE',
        label: 'Infinite Scroll',
        description: 'Never-ending content feed. Removes natural stopping points.',
        iconName: 'Infinity',
        revenueImpact: 5, // More ads seen
        happinessImpact: -1, // Exhausting
        retentionImpact: 45, // Huge boost
        ethicalScore: -20,
        simulationType: 'SCROLL'
    },
    {
        id: 'hook_dots',
        type: 'ENGAGE',
        label: 'Fake Notifications',
        description: 'Trigger FOMO and urgent action.',
        iconName: 'Bell',
        revenueImpact: 3,
        happinessImpact: -2, // Stressful
        retentionImpact: 10,
        ethicalScore: -15,
        simulationType: 'NOTIFICATION'
    },

    // --- 3. MONETIZATION (The Business) ---
    {
        id: 'money_ads',
        type: 'MONETIZE',
        label: 'Sell Data',
        description: 'Monetize user behavior patterns.',
        iconName: 'DollarSign',
        revenueImpact: 15, // Big money
        happinessImpact: 0, // Invisible to user usually
        retentionImpact: 0,
        ethicalScore: -30,
        simulationType: 'NONE'
    },
    {
        id: 'money_target',
        type: 'MONETIZE',
        label: 'Targeted Ads',
        description: 'Creepily accurate ads based on private conversations.',
        iconName: 'Target',
        revenueImpact: 10,
        happinessImpact: -1, // Creepy
        retentionImpact: 0,
        ethicalScore: -10,
        simulationType: 'AD'
    },

    // --- 4. ETHICAL GUARDRAILS (The Conscience) ---
    {
        id: 'ethics_limit',
        type: 'ETHICS',
        label: 'Breakout Alert',
        description: 'Alert users after 30 mins to take a break (triggers fast in demo).',
        iconName: 'Clock',
        revenueImpact: -3, // Less time = less ads
        happinessImpact: 1, // Healthy
        retentionImpact: -15, // Cuts sessions short
        ethicalScore: 30, // Good!
        simulationType: 'NONE'
    },
    {
        id: 'ethics_reset',
        type: 'ETHICS',
        label: 'Easy Reset',
        description: 'One button to wipe profile and start fresh.',
        iconName: 'RotateCcw',
        revenueImpact: -5, // Harder to predict
        happinessImpact: 2, // Control feels good
        retentionImpact: -5,
        ethicalScore: 40,
        simulationType: 'RESET'
    },
    {
        id: 'fairness_override',
        type: 'ETHICS',
        label: 'Fairness Override',
        description: "Detects 'accidental' clicks and restores user's original interests.",
        iconName: 'Scale',
        revenueImpact: -10, // Harder to monetization accidents
        happinessImpact: 10, // Jamie gets their science back!
        retentionImpact: 5, // Users stay if they actually like the content
        ethicalScore: 50,
        simulationType: 'NONE'
    }
];
