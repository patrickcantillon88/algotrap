
import type { AlgorithmModule } from '../../../../types/builder';
import { BUILDER_MODULES } from '../../../../data/builderModules';

export const ModuleLibrary = ({ onAdd }: { onAdd: (m: AlgorithmModule) => void }) => {
    return (
        <div className="bg-slate-800 p-4 border-l border-slate-700 w-80 overflow-y-auto">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Module Library</h3>
            <div className="space-y-3">
                {BUILDER_MODULES.map(module => (
                    <button
                        key={module.id}
                        onClick={() => onAdd(module)}
                        className="w-full text-left bg-slate-700 hover:bg-slate-600 p-3 rounded-lg border border-slate-600 transition-colors group"
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-slate-200 text-sm">{module.label}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold
                                ${module.type === 'CAPTURE' ? 'bg-purple-900 text-purple-200' : ''}
                                ${module.type === 'ENGAGE' ? 'bg-orange-900 text-orange-200' : ''}
                                ${module.type === 'MONETIZE' ? 'bg-green-900 text-green-200' : ''}
                                ${module.type === 'ETHICS' ? 'bg-blue-900 text-blue-200' : ''}
                            `}>{module.type}</span>
                        </div>
                        <p className="text-xs text-slate-400 leading-tight">{module.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};
