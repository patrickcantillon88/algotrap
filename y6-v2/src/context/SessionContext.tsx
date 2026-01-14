import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
    SessionData,
    PipelineStep,
    BuilderResult,
    StationVisit,
    BiometricSummary,
    EyeTrackingSummary,
    MetadataRevelation
} from '../services/sessionService';
import sessionService from '../services/sessionService';

interface SessionContextType {
    session: SessionData | null;
    startSession: () => void;
    recordPipelineStep: (step: PipelineStep) => void;
    recordBuilderResult: (result: BuilderResult, modules: string[], description: string) => void;
    recordStationVisit: (stationId: StationVisit) => void;
    recordBiometrics: (summary: BiometricSummary) => void;
    recordEyeTracking: (summary: EyeTrackingSummary) => void;
    recordMetadata: (revelation: MetadataRevelation) => void;
    endSession: () => void;
    resetSession: () => void;
    isInitialized: boolean;
    isNavigationLocked: boolean;
    setNavigationLocked: (locked: boolean) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [session, setSession] = useState<SessionData | null>(null);
    const [isInitialized, setIsInitialized] = useState(false);

    const [isNavigationLocked, setNavigationLocked] = useState(false);

    // Initialize from storage on mount
    useEffect(() => {
        const existing = sessionService.getSession();
        if (existing) {
            setSession(existing);
        }
        setIsInitialized(true);
    }, []);

    const startSession = useCallback(() => {
        const newSession = sessionService.startSession();
        setSession(newSession);
        setNavigationLocked(false);
    }, []);

    const recordPipelineStep = useCallback((step: PipelineStep) => {
        sessionService.recordPipelineStep(step);
        setSession(sessionService.getSession());
    }, []);

    const recordBuilderResult = useCallback((result: BuilderResult, modules: string[], description: string) => {
        sessionService.recordBuilderResult(result, modules, description);
        setSession(sessionService.getSession());
    }, []);

    const recordStationVisit = useCallback((stationId: StationVisit) => {
        sessionService.recordStationVisit(stationId);
        setSession(sessionService.getSession());
    }, []);

    const recordBiometrics = useCallback((summary: BiometricSummary) => {
        sessionService.recordBiometrics(summary);
        setSession(sessionService.getSession());
    }, []);

    const recordEyeTracking = useCallback((summary: EyeTrackingSummary) => {
        sessionService.recordEyeTracking(summary);
        setSession(sessionService.getSession());
    }, []);

    const recordMetadata = useCallback((revelation: MetadataRevelation) => {
        sessionService.recordMetadata(revelation);
        setSession(sessionService.getSession());
    }, []);

    const endSession = useCallback(() => {
        sessionService.endSession();
        setSession(sessionService.getSession());
        setNavigationLocked(false);
    }, []);

    const resetSession = useCallback(() => {
        sessionService.resetSession();
        setSession(null);
        setNavigationLocked(false);
    }, []);

    return (
        <SessionContext.Provider value={{
            session,
            startSession,
            recordPipelineStep,
            recordBuilderResult,
            recordStationVisit,
            recordBiometrics,
            recordEyeTracking,
            recordMetadata,
            endSession,
            resetSession,
            isInitialized,
            isNavigationLocked,
            setNavigationLocked
        }}>
            {children}
        </SessionContext.Provider>
    );
};

export const useSession = () => {
    const context = useContext(SessionContext);
    if (context === undefined) {
        throw new Error('useSession must be used within a SessionProvider');
    }
    return context;
};
