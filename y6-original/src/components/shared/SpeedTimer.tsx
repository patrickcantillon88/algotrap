import React, { useEffect, useState } from 'react';

const SpeedTimer: React.FC = () => {
    const [ms, setMs] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMs(prev => prev + 17); // Roughly 60fps frame time
        }, 17);
        return () => clearInterval(interval);
    }, []);

    const seconds = (ms / 1000).toFixed(3);

    return (
        <div className="fixed top-20 right-4 z-50 animate-pulse">
            <div className="bg-yellow-400 text-yellow-950 px-3 py-1 rounded shadow-lg border border-yellow-500 font-mono text-xs font-bold flex items-center gap-2">
                <span>⏱️ PROCESSING:</span>
                <span className="w-16 text-right">{seconds}s</span>
            </div>
            <div className="text-[10px] text-yellow-500 font-bold text-right mt-1 drop-shadow opacity-80 uppercase bg-black/50 px-1 rounded inline-block float-right">
                To Reverse: 14 Days
            </div>
        </div>
    );
};

export default SpeedTimer;
