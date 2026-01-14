export interface FootprintData {
    jamieFootprint: string;
    studentFootprints: string[];
    timestamp: number;
}

const KEYS = {
    FOOTPRINTS: 'algo_trap_footprints',
    PROFILE: 'algo_trap_profile'
};

export const StorageService = {
    saveFootprints: (footprints: string[]) => {
        const data: FootprintData = {
            jamieFootprint: 'Pranks', // Fixed scenario
            studentFootprints: footprints,
            timestamp: Date.now()
        };
        localStorage.setItem(KEYS.FOOTPRINTS, JSON.stringify(data));
    },

    getFootprints: (): FootprintData | null => {
        const data = localStorage.getItem(KEYS.FOOTPRINTS);
        return data ? JSON.parse(data) : null;
    },

    saveProgress: (progress: Record<string, boolean>) => {
        const current = StorageService.getProgress() || {};
        const updated = { ...current, ...progress };
        localStorage.setItem(KEYS.PROFILE, JSON.stringify(updated));
    },

    getProgress: (): Record<string, boolean> | null => {
        const data = localStorage.getItem(KEYS.PROFILE);
        return data ? JSON.parse(data) : null;
    }
};

export const saveProgress = StorageService.saveProgress;
export const getProgress = StorageService.getProgress;
