
import React, { useState, useMemo } from 'react';
import { Target } from 'lucide-react';
import ToolCard from './ToolCard';

const SmvCalculator: React.FC = () => {
    const [obsTime, setObsTime] = useState<string>("0.85"); // minutes
    const [rating, setRating] = useState<string>("90"); // percentage
    const [allowance, setAllowance] = useState<string>("15"); // percentage

    const stats = useMemo(() => {
        const time = parseFloat(obsTime);
        const r = parseFloat(rating);
        const a = parseFloat(allowance);

        if (isNaN(time) || isNaN(r) || isNaN(a)) return { basicTime: 0, smv: 0 };

        const basicTime = time * (r / 100);
        const smv = basicTime * (1 + (a / 100));

        return { basicTime, smv };
    }, [obsTime, rating, allowance]);

    return (
        <ToolCard
            title="SMV / SAM Calculator"
            icon={<Target className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">Calculations:</p>
                    <p><strong>Basic Time:</strong> Observed Time x Rating %</p>
                    <p><strong>SMV/SAM:</strong> Basic Time + Allowances (Relaxation, fatigue, etc.)</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Obs. Time (Min)</label>
                        <input
                            type="number"
                            step="0.01"
                            value={obsTime}
                            onChange={(e) => setObsTime(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Operator Rating (%)</label>
                        <input
                            type="number"
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Allowance (%)</label>
                        <input
                            type="number"
                            value={allowance}
                            onChange={(e) => setAllowance(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <span className="text-xs font-bold text-slate-500 uppercase">Basic Time</span>
                        <p className="text-xl font-bold text-slate-700">{stats.basicTime.toFixed(3)} m</p>
                    </div>
                    <div className="p-4 bg-blue-600 rounded-xl border border-blue-700 text-white shadow-lg shadow-blue-500/20">
                        <span className="text-xs font-bold text-blue-200 uppercase">SMV / SAM</span>
                        <p className="text-xl font-bold">{stats.smv.toFixed(3)} m</p>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default SmvCalculator;
