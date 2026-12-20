
import React, { useState, useMemo } from 'react';
import { Zap } from 'lucide-react';
import ToolCard from './ToolCard';

const OeeCalculator: React.FC = () => {
    const [availability, setAvailability] = useState<string>("90");
    const [performance, setPerformance] = useState<string>("85");
    const [quality, setQuality] = useState<string>("98");

    const oee = useMemo(() => {
        const a = parseFloat(availability);
        const p = parseFloat(performance);
        const q = parseFloat(quality);
        if (isNaN(a) || isNaN(p) || isNaN(q)) return 0;
        return (a / 100) * (p / 100) * (q / 100) * 100;
    }, [availability, performance, quality]);

    return (
        <ToolCard
            title="OEE Calculator"
            icon={<Zap className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">OEE = Availability x Performance x Quality</p>
                    <p>A world-class OEE is generally considered to be 85% or higher.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Availability (%)</label>
                    <input
                        type="number"
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Performance (%)</label>
                    <input
                        type="number"
                        value={performance}
                        onChange={(e) => setPerformance(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Quality (%)</label>
                    <input
                        type="number"
                        value={quality}
                        onChange={(e) => setQuality(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-xl text-center">
                    <span className="text-xs font-bold text-amber-600 uppercase">Overall Equipment Effectiveness</span>
                    <p className="text-3xl font-black text-amber-800">{oee.toFixed(2)}%</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default OeeCalculator;
