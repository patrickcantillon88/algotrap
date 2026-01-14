/**
 * SessionService - Manages lesson session data across the app
 */

export interface ShadowProfile {
    impulsivity: number;
    loneliness: number;
    statusSeeking: number;
    riskTolerance: number;
    boredomProne: number;
}

export type PipelineStep = 'COLLECT' | 'CRUNCH' | 'PREDICT' | 'FREEZE' | 'SERVE' | 'CORRECT';
export type BuilderResult = { engagement: number; ethics: number };
export type StationVisit = 1 | 2 | 3;
export interface BiometricSummary { faceScans: number; expressions: string[]; shadowProfile: ShadowProfile | null; marketValue: number; }
export interface EyeTrackingSummary { duration: number; attentionScore: number; gazePatterns: string[]; }
export interface MetadataRevelation {
    label: string;
    dataPoints: number;
    marketValue: number;
}

export interface SessionData {
    sessionId: string;
    startTime: number;
    endTime: number | null;
    lesson1: {
        pipelineCompleted: boolean;
        stepsWitnessed: PipelineStep[];
    };
    builder: {
        completed: boolean;
        modulesUsed: string[];
        engagementScore: number;
        ethicsScore: number;
        algorithmDescription: string;
    };
    stations: {
        visited: StationVisit[];
        station1: {
            faceScans: number;
            expressionsDetected: string[];
            shadowProfile: ShadowProfile | null;
            dataMarketValue: number;
        };
        station2: {
            eyeTrackingSeconds: number;
            attentionScore: number;
            gazePatterns: string[];
        };
        station3: {
            metadataRevealed: MetadataRevelation[];
            hiddenDataPoints: number;
        };
    };
    totals: {
        dataPointsCaptured: number;
        biometricScans: number;
        privacyScore: number;
    };
}

const SESSION_KEY = 'algo_trap_session';

function generateSessionId(): string {
    return `AT-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

function createEmptySession(): SessionData {
    return {
        sessionId: generateSessionId(),
        startTime: Date.now(),
        endTime: null,
        lesson1: { pipelineCompleted: false, stepsWitnessed: [] },
        builder: { completed: false, modulesUsed: [], engagementScore: 0, ethicsScore: 100, algorithmDescription: '' },
        stations: {
            visited: [],
            station1: { faceScans: 0, expressionsDetected: [], shadowProfile: null, dataMarketValue: 0 },
            station2: { eyeTrackingSeconds: 0, attentionScore: 0, gazePatterns: [] },
            station3: { metadataRevealed: [], hiddenDataPoints: 0 },
        },
        totals: { dataPointsCaptured: 0, biometricScans: 0, privacyScore: 100 },
    };
}

export const sessionService = {
    startSession(): SessionData {
        const existing = this.getSession();
        if (existing && !existing.endTime) return existing;
        const session = createEmptySession();
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return session;
    },

    getSession(): SessionData | null {
        const data = localStorage.getItem(SESSION_KEY);
        return data ? JSON.parse(data) : null;
    },

    updateSession(updates: Partial<SessionData>): SessionData {
        const current = this.getSession() || createEmptySession();
        const updated = deepMerge(current, updates);
        updated.totals = this.calculateTotals(updated);
        localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
        return updated;
    },

    recordPipelineStep(step: PipelineStep): void {
        const session = this.getSession();
        if (!session) return;
        if (!session.lesson1.stepsWitnessed.includes(step)) {
            session.lesson1.stepsWitnessed.push(step);
            if (session.lesson1.stepsWitnessed.length >= 6) session.lesson1.pipelineCompleted = true;
            localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        }
    },

    recordBuilderResult(result: BuilderResult, modules: string[], description: string): void {
        this.updateSession({
            builder: {
                completed: true,
                modulesUsed: modules,
                engagementScore: result.engagement,
                ethicsScore: result.ethics,
                algorithmDescription: description,
            },
        });
    },

    recordStationVisit(stationId: StationVisit): void {
        const session = this.getSession();
        if (!session) return;
        if (!session.stations.visited.includes(stationId)) {
            session.stations.visited.push(stationId);
            localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        }
    },

    recordBiometrics(summary: BiometricSummary): void {
        const session = this.getSession();
        if (!session) return;
        session.stations.station1.faceScans = summary.faceScans;
        session.stations.station1.expressionsDetected = summary.expressions;
        session.stations.station1.shadowProfile = summary.shadowProfile;
        session.stations.station1.dataMarketValue = summary.marketValue;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    },

    recordEyeTracking(summary: EyeTrackingSummary): void {
        const session = this.getSession();
        if (!session) return;
        session.stations.station2.eyeTrackingSeconds = summary.duration;
        session.stations.station2.attentionScore = summary.attentionScore;
        session.stations.station2.gazePatterns = summary.gazePatterns;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    },

    recordMetadata(revelation: MetadataRevelation): void {
        const session = this.getSession();
        if (!session) return;
        session.stations.station3.metadataRevealed.push(revelation);
        session.stations.station3.hiddenDataPoints += revelation.dataPoints;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    },

    endSession(): SessionData | null {
        const session = this.getSession();
        if (!session) return null;
        session.endTime = Date.now();
        session.totals = this.calculateTotals(session);
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        return session;
    },

    resetSession(): void {
        localStorage.removeItem(SESSION_KEY);
    },

    calculateTotals(session: SessionData): SessionData['totals'] {
        const biometricScans = session.stations.station1.faceScans;
        const dataPointsCaptured =
            session.lesson1.stepsWitnessed.length * 10 +
            session.builder.modulesUsed.length * 15 +
            biometricScans * 5 +
            session.stations.station2.eyeTrackingSeconds +
            session.stations.station3.hiddenDataPoints * 20;

        let privacyScore = 100;
        privacyScore -= session.stations.visited.length * 15;
        privacyScore -= Math.min(30, biometricScans * 2);
        privacyScore -= Math.min(20, session.stations.station3.metadataRevealed.length * 5);
        privacyScore = Math.max(0, Math.min(100, privacyScore));

        return { dataPointsCaptured, biometricScans, privacyScore };
    },

    getPrivacyGrade(score: number): string {
        if (score >= 90) return 'A';
        if (score >= 80) return 'B+';
        if (score >= 70) return 'B';
        if (score >= 60) return 'C+';
        if (score >= 50) return 'C';
        if (score >= 40) return 'D+';
        if (score >= 30) return 'D';
        return 'F';
    },

    getSessionDuration(session: SessionData): number {
        const endTime = session.endTime || Date.now();
        return Math.round((endTime - session.startTime) / 60000);
    },
};

function deepMerge(target: any, source: any): any {
    const result = { ...target };
    for (const key in source) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
            result[key] = deepMerge(target[key], source[key]);
        } else if (source[key] !== undefined) {
            result[key] = source[key];
        }
    }
    return result;
}

export default sessionService;
