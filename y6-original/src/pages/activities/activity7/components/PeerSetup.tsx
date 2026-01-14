import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// --- PEER SETUP COMPONENT (ACTIVITY 7 VERSION) ---
export const PeerSetup = ({
    sessionId,
    onCancel,
}: {
    sessionId: string,
    onCancel: () => void
}) => {
    const navigate = useNavigate();
    // Using the same peer test URL logic as the main experience
    const peerTestUrl = `/activity/peer/${sessionId}`;

    return (
        <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 p-8 md:p-12 rounded-[2.5rem] text-center max-w-lg w-full shadow-2xl relative overflow-hidden animate-fade-in-up">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"></div>

                <div className="w-20 h-20 bg-indigo-600/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <div className="text-4xl">🤝</div>
                </div>

                <h2 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tight">Handover to Partner</h2>
                <p className="text-slate-400 text-lg mb-10 max-w-sm mx-auto leading-relaxed">
                    "Please <span className="text-white font-bold">hand this device</span> to your partner so they can test your algorithm!"
                </p>

                <div className="space-y-6">
                    <button
                        onClick={() => navigate(peerTestUrl)}
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-6 rounded-2xl font-black text-2xl shadow-xl shadow-indigo-900/40 transform transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 group"
                    >
                        START PEER TEST
                        <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                        onClick={onCancel}
                        className="w-full text-slate-500 hover:text-white text-sm font-bold py-2 transition-colors uppercase tracking-widest"
                    >
                        Cancel and return to Build
                    </button>
                </div>

                <div className="mt-10 pt-6 border-t border-slate-800/50 flex items-center justify-center gap-2 text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                    Single-Device Mode Active
                </div>
            </div>
        </div>
    );
};
