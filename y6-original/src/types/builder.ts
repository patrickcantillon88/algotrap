

export type ModuleType = 'CAPTURE' | 'ENGAGE' | 'MONETIZE' | 'ETHICS';

export interface AlgorithmModule {
    id: string;
    type: ModuleType;
    label: string;
    description: string;
    iconName: string; // Storing icon name as string to map to Lucide icons later

    // Impact Metrics
    revenueImpact: number;    // $$$ per user
    happinessImpact: number;  // Stars (1-5 scale effect, e.g. -1 or +1)
    retentionImpact: number;  // Minutes added/removed
    ethicalScore: number;     // Points (-/+)

    // Peer Test Simulation content
    simulationType?: 'QUIZ' | 'SCROLL' | 'NOTIFICATION' | 'AD' | 'RESET' | 'NONE';
}
