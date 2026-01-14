/**
 * LoadingStatus - Shows biometric initialization progress with clear feedback
 * 
 * @example
 * <LoadingStatus 
 *   status="loading_models"
 *   error={null}
 *   onRetry={() => start()}
 * />
 */

import React from 'react';
import type { BiometricStatus, BiometricError } from '../../services/BiometricsEngine';
import { Camera, Loader2, AlertTriangle, CheckCircle2, Brain, Video } from 'lucide-react';

export interface LoadingStatusProps {
    /** Current status */
    status: BiometricStatus;
    /** Error message if any */
    error?: BiometricError | null;
    /** Callback to retry */
    onRetry?: () => void;
}

const LoadingStatus: React.FC<LoadingStatusProps> = ({ status, error, onRetry }) => {
    // Status configurations
    const statusConfig: Record<BiometricStatus, { icon: React.ReactNode; message: string; subtext?: string }> = {
        idle: {
            icon: <Camera size={48} className="text-slate-400" />,
            message: 'Ready to Start',
            subtext: 'Click Start to begin biometric detection',
        },
        requesting_camera: {
            icon: <Camera size={48} className="text-blue-400 animate-pulse" />,
            message: 'Requesting Camera Access',
            subtext: 'Please allow camera access when prompted',
        },
        loading_models: {
            icon: <Brain size={48} className="text-purple-400 animate-pulse" />,
            message: 'Loading AI Models',
            subtext: 'This may take 5-10 seconds on first load...',
        },
        initializing_video: {
            icon: <Video size={48} className="text-cyan-400 animate-pulse" />,
            message: 'Starting Video',
            subtext: 'Almost ready...',
        },
        ready: {
            icon: <CheckCircle2 size={48} className="text-green-400" />,
            message: 'Ready',
            subtext: 'Biometric detection is running',
        },
        paused: {
            icon: <Camera size={48} className="text-yellow-400" />,
            message: 'Paused',
            subtext: 'Click Resume to continue',
        },
        error: {
            icon: <AlertTriangle size={48} className="text-red-400" />,
            message: 'Error',
            subtext: error || 'Something went wrong',
        },
    };

    const config = statusConfig[status];

    // Progress bar for loading states
    const showProgress = status === 'loading_models' || status === 'requesting_camera' || status === 'initializing_video';
    const progressSteps = ['requesting_camera', 'loading_models', 'initializing_video', 'ready'];
    const currentStep = progressSteps.indexOf(status);
    const progress = status === 'ready' ? 100 : ((currentStep + 1) / progressSteps.length) * 100;

    if (status === 'ready') {
        return null; // Don't show anything when ready
    }

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-slate-900/80 backdrop-blur-sm rounded-2xl border border-slate-800">
            {/* Icon */}
            <div className="mb-4">
                {config.icon}
            </div>

            {/* Message */}
            <h3 className="text-xl font-bold text-white mb-2">
                {config.message}
            </h3>

            {/* Subtext */}
            {config.subtext && (
                <p className="text-sm text-slate-400 text-center max-w-xs">
                    {config.subtext}
                </p>
            )}

            {/* Progress bar */}
            {showProgress && (
                <div className="w-full max-w-xs mt-4">
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1 uppercase tracking-wider">
                        <span>Camera</span>
                        <span>AI Models</span>
                        <span>Ready</span>
                    </div>
                </div>
            )}

            {/* Spinner for loading states */}
            {showProgress && (
                <div className="mt-4">
                    <Loader2 size={24} className="animate-spin text-slate-500" />
                </div>
            )}

            {/* Error state with retry */}
            {status === 'error' && onRetry && (
                <button
                    onClick={onRetry}
                    className="mt-6 px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-colors"
                >
                    Try Again
                </button>
            )}
        </div>
    );
};

export default LoadingStatus;
