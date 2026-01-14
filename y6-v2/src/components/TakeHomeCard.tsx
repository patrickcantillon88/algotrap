import React from 'react';
import { Shield, Lock, CheckCircle2, Share2, Download } from 'lucide-react';

interface TakeHomeCardProps {
    userName?: string;
    stats?: {
        stationsCompleted: number;
        biometricsCaptured: number;
        privacyScore: number;
    };
}

export const TakeHomeCard: React.FC<TakeHomeCardProps> = ({
    userName = "Agent",
    stats = { stationsCompleted: 3, biometricsCaptured: 12, privacyScore: 85 }
}) => {
    return (
        <div className="max-w-md w-full bg-slate-900 border-2 border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl font-sans text-white relative group">
            {/* Holographic Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 relative">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <Shield size={80} />
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-1 opacity-80">Security Clearance</h3>
                <h2 className="text-2xl font-black italic uppercase tracking-tighter">Citizen Data Profile</h2>
            </div>

            <div className="p-8 space-y-8">
                {/* User Info */}
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-slate-800 rounded-2xl border-2 border-indigo-500/30 flex items-center justify-center text-3xl shadow-inner">
                        👤
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Digital Identitiy</p>
                        <p className="text-xl font-black text-white">{userName}</p>
                        <div className="flex gap-2 mt-1">
                            <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-bold border border-green-500/30">VERIFIED</span>
                            <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-bold border border-blue-500/30">LEVEL 12</span>
                        </div>
                    </div>
                </div>

                {/* Achievements */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-slate-800/50 p-3 rounded-xl border border-white/5 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Missions</p>
                        <p className="text-xl font-black">{stats.stationsCompleted}/3</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-xl border border-white/5 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Captured</p>
                        <p className="text-xl font-black">{stats.biometricsCaptured}</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-xl border border-white/5 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Awareness</p>
                        <p className="text-xl font-black text-indigo-400">{stats.privacyScore}%</p>
                    </div>
                </div>

                {/* Lessons Learned */}
                <div className="space-y-4">
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Encryption Key: "Lessons"</p>
                    <ul className="space-y-3">
                        {[
                            "If it's free, YOU are the product.",
                            "Algorithms assume; they don't know.",
                            "Surveillance scales inequality.",
                            "Your face is your ultimate password."
                        ].map((lesson, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm font-medium text-slate-300">
                                <CheckCircle2 size={16} className="text-indigo-500 shrink-0 mt-0.5" />
                                <span>{lesson}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Actionable Advice */}
                <div className="bg-indigo-900/20 p-6 rounded-2xl border border-indigo-500/30 space-y-3">
                    <div className="flex items-center gap-2 text-indigo-400">
                        <Lock size={16} />
                        <span className="text-xs font-black uppercase tracking-widest">Privacy Protocols</span>
                    </div>
                    <ul className="text-xs space-y-2 text-indigo-100/70 font-medium">
                        <li>• Audit app permissions weekly</li>
                        <li>• Disable camera access for browser</li>
                        <li>• Use physical camera covers</li>
                    </ul>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-4">
                    <button className="flex-1 bg-white text-slate-900 py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-all shadow-lg active:scale-95">
                        <Download size={16} /> SAVE CARD
                    </button>
                    <button className="p-3 bg-slate-800 text-white rounded-xl border border-white/10 hover:bg-slate-700 transition-all active:scale-95">
                        <Share2 size={18} />
                    </button>
                </div>
            </div>

            {/* Scanning Effect Overlay */}
            <div className="absolute inset-0 pointer-events-none border-2 border-transparent group-hover:border-indigo-500/50 transition-all duration-700 rounded-[2rem]"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-scan pointer-events-none"></div>
        </div>
    );
};
