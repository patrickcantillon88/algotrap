import type { AlgorithmModule } from '../../../../types/builder';
import { BUILDER_MODULES } from '../../../../data/builderModules';

export const ModuleLibrary = ({ onAdd }: { onAdd: (m: AlgorithmModule) => void }) => {

    return (
        <div className="p-4 w-full flex flex-col">
            <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4">Module Library</h3>
            <div className="space-y-3">
                {BUILDER_MODULES.map(module => (
                    <button
                        key={module.id}
                        onClick={() => onAdd(module)}
                        className="w-full text-left bg-slate-800/50 hover:bg-slate-700/50 p-4 rounded-xl border border-slate-800 hover:border-indigo-500/50 transition-all group relative overflow-hidden active:scale-[0.98]"
                    >
                        <div className="relative z-10">
                            <div className="flex items-start justify-between gap-2 mb-2">
                                <span className="font-bold text-slate-200 text-sm leading-tight">{module.label}</span>
                            </div>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-black uppercase tracking-tighter
                                ${module.type === 'CAPTURE' ? 'bg-purple-900/50 text-purple-300' : ''}
                                ${module.type === 'ENGAGE' ? 'bg-orange-900/50 text-orange-300' : ''}
                                ${module.type === 'MONETIZE' ? 'bg-green-900/50 text-green-300' : ''}
                                ${module.type === 'ETHICS' ? 'bg-blue-900/50 text-blue-300' : ''}
                            `}>{module.type}</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
