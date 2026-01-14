/**
 * BiometricDisplay - Grid display of all enabled metrics
 * 
 * @example
 * <BiometricDisplay 
 *   metrics={metrics}
 *   config={{ showGaze: true, showBlinks: true }}
 * />
 */

import React from 'react';
import type { BiometricMetrics } from '../../services/BiometricsEngine';
import MetricCard from './MetricCard';

export interface BiometricDisplayConfig {
    showGaze?: boolean;
    showBlinks?: boolean;
    showHeadTilt?: boolean;
    showFidget?: boolean;
    showLookAway?: boolean;
    /** Show confidence indicator */
    showConfidence?: boolean;
}

export interface BiometricDisplayProps {
    /** Current metrics */
    metrics: BiometricMetrics;
    /** Which metrics to display */
    config?: BiometricDisplayConfig;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Layout direction */
    layout?: 'grid' | 'row';
}

const BiometricDisplay: React.FC<BiometricDisplayProps> = ({
    metrics,
    config = {
        showGaze: true,
        showBlinks: true,
        showHeadTilt: true,
        showFidget: true,
        showLookAway: true,
        showConfidence: true,
    },
    size = 'md',
    layout = 'grid',
}) => {
    const layoutClass = layout === 'grid'
        ? 'grid grid-cols-2 md:grid-cols-3 gap-4'
        : 'flex flex-wrap gap-4';

    return (
        <div className={layoutClass}>
            {config.showGaze && (
                <MetricCard
                    type="gaze"
                    value={metrics.gazeOnScreen}
                    label="Looking at Screen"
                    icon="👀"
                    size={size}
                />
            )}

            {config.showBlinks && (
                <MetricCard
                    type="blinks"
                    value={metrics.blinksPerMinute}
                    label="Blinks/Min"
                    icon="👁️"
                    threshold={25}
                    warningMessage="High blink rate - you may be tired"
                    size={size}
                />
            )}

            {config.showHeadTilt && (
                <MetricCard
                    type="headTilt"
                    value={metrics.headTiltDegrees}
                    label="Head Tilt"
                    icon="🙂"
                    threshold={20}
                    warningMessage="Straighten up!"
                    size={size}
                />
            )}

            {config.showFidget && (
                <MetricCard
                    type="fidget"
                    value={metrics.fidgetCount}
                    label="Fidget Count"
                    icon="✋"
                    threshold={10}
                    warningMessage="Restlessness detected"
                    size={size}
                />
            )}

            {config.showLookAway && (
                <MetricCard
                    type="lookAway"
                    value={metrics.lookAwayCount}
                    label="Look Aways"
                    icon="👁️‍🗨️"
                    threshold={10}
                    warningMessage="Frequent distractions"
                    size={size}
                />
            )}

            {config.showConfidence && (
                <div className={`
                    ${size === 'sm' ? 'p-2' : size === 'md' ? 'p-3' : 'p-4'}
                    bg-slate-800/50 border border-slate-700 rounded-xl
                `}>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">
                        Detection Quality
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full transition-all duration-300 ${metrics.confidence > 0.7 ? 'bg-green-500' :
                                    metrics.confidence > 0.4 ? 'bg-yellow-500' : 'bg-red-500'
                                    }`}
                                style={{ width: `${metrics.confidence * 100}%` }}
                            />
                        </div>
                        <span className="text-xs text-slate-400 font-mono">
                            {Math.round(metrics.confidence * 100)}%
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BiometricDisplay;
