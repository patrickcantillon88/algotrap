import React from 'react';
import type { AlgorithmModule } from '../../../../types/builder';
import { DollarSign, Heart, Users, Shield, TrendingUp, TrendingDown } from 'lucide-react';

interface MetricsDashboardProps {
    selectedModules: (AlgorithmModule | null)[];
    onClose: () => void;
}

const MetricBar = ({
    label,
    value,
    max,
    color,
    icon: Icon
}: {
    label: string;
    value: number;
    max: number;
    color: string;
    icon: React.ElementType;
}) => {
    const percentage = Math.abs((value / max) * 100);
    const isPositive = value >= 0;

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Icon size={20} className={`${color}`} />
                    <span className="font-bold text-white">{label}</span>
                </div>
                <div className={`text-2xl font-black ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{value}
                </div>
            </div>
            <div className="h-8 bg-slate-800 rounded-full overflow-hidden relative">
                <div
                    className={`h-full ${color.replace('text-', 'bg-')} transition-all duration-1000`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
            <div className="text-xs text-slate-500 mt-1">
                {isPositive ? '↑' : '↓'} {percentage.toFixed(0)}% impact
            </div>
        </div>
    );
};

export default function MetricsDashboard({ selectedModules, onClose }: MetricsDashboardProps) {
    const modules = selectedModules.filter(m => m !== null) as AlgorithmModule[];

    // Calculate totals
    const revenue = modules.reduce((sum, m) => sum + m.revenueImpact, 0);
    const happiness = modules.reduce((sum, m) => sum + m.happinessImpact, 0);
    const retention = modules.reduce((sum, m) => sum + m.retentionImpact, 0);
    const ethicalScore = modules.reduce((sum, m) => sum + m.ethicalScore, 0);

    const getBiasLevel = () => {
        const monetizeCount = modules.filter(m => m.type === 'MONETIZE').length;
        const ethicsCount = modules.filter(m => m.type === 'ETHICS').length;

        if (ethicsCount >= 2) return { level: 'Low', color: 'text-green-400', desc: 'User-friendly design' };
        if (monetizeCount >= 2 && ethicsCount === 0) return { level: 'High', color: 'text-red-400', desc: 'Profit-focused' };
        return { level: 'Medium', color: 'text-yellow-400', desc: 'Balanced approach' };
    };

    const bias = getBiasLevel();

    return (
        <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-700 shadow-2xl">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-t-2xl">
                    <h2 className="text-3xl font-black text-white mb-2">
                        📊 Algorithm Impact Report
                    </h2>
                    <p className="text-indigo-100">
                        See how your design choices affect users and business
                    </p>
                </div>

                <div className="p-6">
                    {/* Module Summary */}
                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-white mb-4">Your Algorithm</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {modules.map((module, i) => (
                                <div
                                    key={i}
                                    className="bg-slate-800 rounded-lg p-3 flex items-center gap-3"
                                >
                                    <div className="text-2xl">
                                        {module.type === 'CAPTURE' && '🎣'}
                                        {module.type === 'ENGAGE' && '🔥'}
                                        {module.type === 'MONETIZE' && '💸'}
                                        {module.type === 'ETHICS' && '🛡️'}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-bold text-white text-sm">{module.label}</div>
                                        <div className="text-xs text-slate-400">{module.description}</div>
                                    </div>
                                    <div className={`text-xs font-black px-2 py-1 rounded-full
                                        ${module.type === 'CAPTURE' ? 'bg-purple-900/50 text-purple-300' : ''}
                                        ${module.type === 'ENGAGE' ? 'bg-orange-900/50 text-orange-300' : ''}
                                        ${module.type === 'MONETIZE' ? 'bg-green-900/50 text-green-300' : ''}
                                        ${module.type === 'ETHICS' ? 'bg-blue-900/50 text-blue-300' : ''}
                                    `}>
                                        {module.type}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-white mb-4">Impact Metrics</h3>

                        <MetricBar
                            label="Revenue"
                            value={revenue}
                            max={50}
                            color="text-green-400"
                            icon={DollarSign}
                        />

                        <MetricBar
                            label="User Happiness"
                            value={happiness}
                            max={10}
                            color="text-pink-400"
                            icon={Heart}
                        />

                        <MetricBar
                            label="User Retention"
                            value={retention}
                            max={100}
                            color="text-blue-400"
                            icon={Users}
                        />

                        <MetricBar
                            label="Ethical Score"
                            value={ethicalScore}
                            max={100}
                            color={ethicalScore >= 0 ? 'text-green-400' : 'text-red-400'}
                            icon={Shield}
                        />
                    </div>

                    {/* Bias Analysis */}
                    <div className="bg-slate-800 rounded-xl p-6 mb-6">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <Shield className="text-yellow-400" />
                            Bias Analysis
                        </h3>
                        <div className="flex items-center gap-4 mb-3">
                            <div className="text-sm text-slate-300">Algorithm Bias:</div>
                            <div className={`text-2xl font-black ${bias.color}`}>
                                {bias.level}
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm">
                            {bias.desc}
                        </p>
                    </div>

                    {/* Insights */}
                    <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6 border border-purple-500/30">
                        <h3 className="text-lg font-bold text-white mb-3">💡 Key Insights</h3>
                        <ul className="space-y-2 text-sm text-slate-300">
                            {revenue > 20 && (
                                <li className="flex items-start gap-2">
                                    <TrendingUp className="text-green-400 shrink-0 mt-0.5" size={16} />
                                    <span>High revenue potential, but consider user wellbeing</span>
                                </li>
                            )}
                            {happiness < 0 && (
                                <li className="flex items-start gap-2">
                                    <TrendingDown className="text-red-400 shrink-0 mt-0.5" size={16} />
                                    <span>Users may feel manipulated or stressed</span>
                                </li>
                            )}
                            {ethicalScore < -20 && (
                                <li className="flex items-start gap-2">
                                    <Shield className="text-red-400 shrink-0 mt-0.5" size={16} />
                                    <span>Low ethical score - consider adding guardrails</span>
                                </li>
                            )}
                            {retention > 50 && (
                                <li className="flex items-start gap-2">
                                    <Users className="text-blue-400 shrink-0 mt-0.5" size={16} />
                                    <span>Very addictive - users may struggle to stop</span>
                                </li>
                            )}
                            {modules.length < 3 && (
                                <li className="flex items-start gap-2">
                                    <span className="text-yellow-400">⚠️</span>
                                    <span>Try adding more modules to see different impacts</span>
                                </li>
                            )}
                        </ul>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-6">
                        <button
                            onClick={onClose}
                            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold transition-colors"
                        >
                            Back to Studio
                        </button>
                        <button
                            onClick={() => window.print()}
                            className="px-6 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-bold transition-colors"
                        >
                            📄 Print Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
