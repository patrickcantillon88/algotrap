/**
 * MetricCard - Displays a single biometric metric with visual feedback
 * 
 * @example
 * <MetricCard 
 *   type="blinks"
 *   value={28}
 *   label="Blinks/Min"
 *   icon="👁️"
 *   threshold={25}
 *   warningMessage="You might be tired"
 * />
 */

import React from 'react';

export interface MetricCardProps {
    /** Type of metric for styling */
    type: 'gaze' | 'blinks' | 'headTilt' | 'fidget' | 'lookAway';
    /** Current value */
    value: number | boolean;
    /** Display label */
    label: string;
    /** Emoji or icon */
    icon?: string;
    /** Threshold for warning state */
    threshold?: number;
    /** Message to show when threshold exceeded */
    warningMessage?: string;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
}

const MetricCard: React.FC<MetricCardProps> = ({
    type,
    value,
    label,
    icon = '📊',
    threshold,
    warningMessage,
    size = 'md',
}) => {
    // Determine warning state
    const isWarning = threshold !== undefined && typeof value === 'number' && value > threshold;
    const isBoolean = typeof value === 'boolean';

    // Color schemes by type
    const colorSchemes = {
        gaze: { bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
        blinks: { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400' },
        headTilt: { bg: 'bg-cyan-500/20', border: 'border-cyan-500/50', text: 'text-cyan-400' },
        fidget: { bg: 'bg-orange-500/20', border: 'border-orange-500/50', text: 'text-orange-400' },
        lookAway: { bg: 'bg-red-500/20', border: 'border-red-500/50', text: 'text-red-400' },
    };

    const warningColors = {
        bg: 'bg-red-500/30',
        border: 'border-red-500',
        text: 'text-red-400',
    };

    const colors = isWarning ? warningColors : colorSchemes[type];

    // Size classes
    const sizeClasses = {
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-6',
    };

    const iconSizes = {
        sm: 'text-xl',
        md: 'text-2xl',
        lg: 'text-4xl',
    };

    const valueSizes = {
        sm: 'text-lg',
        md: 'text-2xl',
        lg: 'text-4xl',
    };

    // Format display value
    const displayValue = isBoolean
        ? (value ? '✓ Yes' : '✗ No')
        : typeof value === 'number'
            ? type === 'headTilt'
                ? `${value > 0 ? '+' : ''}${value}°`
                : value.toString()
            : value;

    return (
        <div
            className={`
                ${sizeClasses[size]}
                ${colors.bg}
                border ${colors.border}
                rounded-xl
                transition-all duration-300
                ${isWarning ? 'animate-pulse' : ''}
            `}
        >
            <div className="flex items-center justify-between mb-2">
                <span className={`${iconSizes[size]}`}>{icon}</span>
                {isBoolean && (
                    <div className={`w-3 h-3 rounded-full ${value ? 'bg-green-500' : 'bg-red-500'}`} />
                )}
            </div>

            <div className={`${valueSizes[size]} font-black ${colors.text} font-mono`}>
                {displayValue}
            </div>

            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider">
                {label}
            </div>

            {isWarning && warningMessage && (
                <div className="mt-2 text-xs text-red-400 font-medium animate-fade-in">
                    ⚠️ {warningMessage}
                </div>
            )}
        </div>
    );
};

export default MetricCard;
