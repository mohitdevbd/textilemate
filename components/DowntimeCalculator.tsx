
import React, { useState, useMemo } from 'react';
import { Timer } from 'lucide-react';
import ToolCard from './ToolCard';

const DowntimeCalculator: React.FC = () => {
    const [minutes, setMinutes] = useState<string>("45");
    const [hourlyRate, setHourlyRate] = useState<string>("150"); // Cost per hour for the line

    const stats = useMemo(() => {
        const m = parseFloat(minutes);
        const rate = parseFloat(hourlyRate);
        if (isNaN(m) || isNaN(rate)) return 0;
        return (m / 60) * rate;
    }, [minutes, hourlyRate]);

    return (
        <ToolCard
            title="Downtime Cost Tool"
            icon={<Timer className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Estimates the financial loss caused by machine or line downtime based on an hourly overhead rate.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Non-Productive Time (Min)</label>
                    <input
                        type="number"
                        value={minutes}
                        onChange={(e) => setMinutes(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Line Overhead Rate ($/Hr)</label>
                    <input
                        type="number"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="mt-6 p-4 bg-rose-50 border border-rose-100 rounded-xl text-center">
                    <span className="text-xs font-bold text-rose-600 uppercase">Estimated Loss</span>
                    <p className="text-3xl font-black text-rose-900">${stats.toFixed(2)}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default DowntimeCalculator;
