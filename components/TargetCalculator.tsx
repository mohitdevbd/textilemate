
import React, { useState, useMemo } from 'react';
import { Target } from 'lucide-react';
import ToolCard from './ToolCard';

const TargetCalculator: React.FC = () => {
    const [hours, setHours] = useState<string>("8");
    const [efficiency, setEfficiency] = useState<string>("75");
    const [sam, setSam] = useState<string>("12");
    const [manpower, setManpower] = useState<string>("40");

    const stats = useMemo(() => {
        const h = parseFloat(hours);
        const eff = parseFloat(efficiency);
        const s = parseFloat(sam);
        const m = parseFloat(manpower);

        if (isNaN(h) || isNaN(eff) || isNaN(s) || isNaN(m) || s <= 0) return 0;
        
        // Target = (Manpower * Hours * 60 * Eff%) / SAM
        return (m * h * 60 * (eff / 100)) / s;
    }, [hours, efficiency, sam, manpower]);

    return (
        <ToolCard
            title="Daily Target Calculator"
            icon={<Target className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">Formula:</p>
                    <p>(Manpower x Working Hours x 60 x Efficiency%) / SAM</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Working Hours</label>
                    <input
                        type="number"
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Eff. Target (%)</label>
                    <input
                        type="number"
                        value={efficiency}
                        onChange={(e) => setEfficiency(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Product SAM</label>
                    <input
                        type="number"
                        value={sam}
                        onChange={(e) => setSam(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Manpower</label>
                    <input
                        type="number"
                        value={manpower}
                        onChange={(e) => setManpower(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 p-6 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl text-white shadow-xl">
                <span className="text-xs font-bold text-blue-200 uppercase tracking-widest">Calculated Production Target</span>
                <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl font-black">{Math.floor(stats)}</span>
                    <span className="text-lg font-medium text-blue-200">Units/Day</span>
                </div>
            </div>
        </ToolCard>
    );
};

export default TargetCalculator;
