import React from 'react';
import { Camera, Activity } from 'lucide-react';

// This is a preserved snippet of the "Stations" section that was removed from Home.tsx
// It was intended to be saved as an "extension idea".
// The components referenced (Station1, Station2) likely still exist in the codebase
// but are no longer linked from the main flow.

/* 
Usage: 
<StationsSection navigate={navigate} />
*/

const Card: React.FC<{ title: string; subtitle: string; color: string; icon: React.ReactNode; onClick: () => void }> = ({ title, subtitle, color, icon, onClick }) => (
    <button onClick={onClick} className={`w-full p-6 rounded-2xl ${color} text-white shadow-lg transform transition active:scale-95 flex items-center justify-between group text-left`}>
        <div>
            <h3 className="text-2xl font-bold mb-1">{title}</h3>
            <p className="opacity-90 text-sm">{subtitle}</p>
        </div>
        <div className="p-3 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">
            {icon}
        </div>
    </button>
);

export const StationsSection = ({ navigate }: { navigate: (path: string) => void }) => {
    return (
        <section className="space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stations (Extension Idea)</h2>
            <Card
                title="Station 1"
                subtitle="The Assumption Machine"
                color="bg-purple-600"
                icon={<Camera size={24} />}
                onClick={() => navigate('/station-1')}
            />
            <Card
                title="Station 2"
                subtitle="FocusFlow Biometrics"
                color="bg-blue-600"
                icon={<Activity size={24} />}
                onClick={() => navigate('/station-2')}
            />
        </section>
    );
};
