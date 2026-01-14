/**
 * useBiometrics - React hook for biometric detection
 * 
 * Provides a clean React interface to the BiometricsEngine service
 * with automatic cleanup and proper state management.
 * 
 * @example
 * const { status, metrics, start, stop, videoRef } = useBiometrics({
 *   enabled: { gaze: true, blinks: true },
 *   onError: (err) => console.error(err)
 * });
 */

import { useRef, useState, useCallback, useEffect } from 'react';
import { BiometricsEngine } from '../services/BiometricsEngine';
import type {
    BiometricMetrics,
    BiometricStatus,
    BiometricError,
    BiometricsConfig,
    BiometricSessionData,
} from '../services/BiometricsEngine';

export interface UseBiometricsConfig {
    /** Which metrics to track */
    enabled?: {
        gaze?: boolean;
        blinks?: boolean;
        headTilt?: boolean;
        fidget?: boolean;
    };
    /** Metrics update interval in ms (default: 100) */
    updateInterval?: number;
    /** Callback when error occurs */
    onError?: (error: BiometricError) => void;
    /** Auto-start on mount */
    autoStart?: boolean;
}

export interface UseBiometricsReturn {
    /** Current engine status */
    status: BiometricStatus;
    /** Latest metrics (null if not ready) */
    metrics: BiometricMetrics | null;
    /** Current error (null if no error) */
    error: BiometricError | null;
    /** Reference to attach to video element */
    videoRef: React.RefObject<HTMLVideoElement | null>;
    /** Start detection */
    start: () => Promise<void>;
    /** Pause detection */
    pause: () => void;
    /** Resume detection */
    resume: () => void;
    /** Stop detection and get session data */
    stop: () => BiometricSessionData | null;
    /** Export session as JSON string */
    exportSession: () => string;
    /** Reset error state and try again */
    retry: () => Promise<void>;
}

export function useBiometrics(config: UseBiometricsConfig = {}): UseBiometricsReturn {
    const {
        enabled = { gaze: true, blinks: true, headTilt: true, fidget: true },
        onError,
        autoStart = false,
    } = config;

    // State
    const [status, setStatus] = useState<BiometricStatus>('idle');
    const [metrics, setMetrics] = useState<BiometricMetrics | null>(null);
    const [error, setError] = useState<BiometricError | null>(null);

    // Refs
    const videoRef = useRef<HTMLVideoElement>(null);
    const engineRef = useRef<BiometricsEngine | null>(null);
    const isInitializedRef = useRef(false);

    // Create engine config
    const engineConfig: BiometricsConfig = {
        enabled,
        performance: {
            detectionFPS: 10,
            modelPrecision: 'lite',
        },
    };

    /**
     * Start detection
     */
    const start = useCallback(async () => {
        if (!videoRef.current) {
            console.error('useBiometrics: videoRef not attached');
            return;
        }

        // Clean up previous engine if exists
        if (engineRef.current) {
            engineRef.current.dispose();
        }

        // Create new engine
        const engine = new BiometricsEngine(engineConfig);
        engineRef.current = engine;

        // Register callbacks
        engine.onStatusChanged((newStatus) => {
            setStatus(newStatus);
        });

        engine.onMetricsUpdated((newMetrics) => {
            setMetrics(newMetrics);
        });

        engine.onErrorOccurred((err) => {
            setError(err);
            onError?.(err);
        });

        // Initialize
        setError(null);
        const result = await engine.initialize(videoRef.current);

        if (result === 'ready') {
            engine.startSession();
            isInitializedRef.current = true;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [onError]);

    /**
     * Pause detection
     */
    const pause = useCallback(() => {
        engineRef.current?.pauseSession();
    }, []);

    /**
     * Resume detection
     */
    const resume = useCallback(() => {
        engineRef.current?.resumeSession();
    }, []);

    /**
     * Stop detection and return session data
     */
    const stop = useCallback((): BiometricSessionData | null => {
        const sessionData = engineRef.current?.stopSession() || null;
        return sessionData;
    }, []);

    /**
     * Export session as JSON
     */
    const exportSession = useCallback((): string => {
        return engineRef.current?.exportSession() || '{}';
    }, []);

    /**
     * Retry after error
     */
    const retry = useCallback(async () => {
        setError(null);
        setStatus('idle');
        await start();
    }, [start]);

    // Auto-start if configured
    useEffect(() => {
        if (autoStart && videoRef.current && !isInitializedRef.current) {
            start();
        }
    }, [autoStart, start]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (engineRef.current) {
                engineRef.current.dispose();
                engineRef.current = null;
            }
        };
    }, []);

    return {
        status,
        metrics,
        error,
        videoRef,
        start,
        pause,
        resume,
        stop,
        exportSession,
        retry,
    };
}

export default useBiometrics;
