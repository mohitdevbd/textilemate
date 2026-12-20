
import React, { useState, useMemo } from 'react';
import { Percent } from 'lucide-react';
import ToolCard from './ToolCard';

const EfficiencyCalculator: React.FC = () => {
    const [production, setProduction] = useState<string>("450");
    const [sam, setSam] = useState<string>("12");
    const [manpower, setManpower] = useState<string>("40");
    const [hours, setHours] = useState<string>("8");

    const efficiency = useMemo(() => {
        const p = parseFloat(production);
        const s = parseFloat(sam);
        const m = parseFloat(manpower);
        const h = parseFloat(hours);

        if (isNaN(p) || isNaN(s) || isNaN(m) || isNaN(h) || m <= 0 || h <= 0) return 0;
        
        // Efficiency % = (Total Output * SAM) / (Total Manpower * Working Minutes) * 100
        const totalMinutes = m * h * 60;
        return ((p * s) / totalMinutes) * 100;
    }, [production, sam, manpower, hours]);

    return (
        <ToolCard
            title="Line Efficiency Calc"
            icon={<Percent className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Measures the actual productivity of a sewing line compared to its standard capacity.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Actual Output</label>
                    <input
                        type="number"
                        value={production}
                        onChange={(e) => setProduction(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">SAM</label>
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
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Worked Hours</label>
                    <input
                        type="number"
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center">
                <span className="text-xs font-bold text-emerald-600 uppercase">Achieved Efficiency</span>
                <p className="text-3xl font-black text-emerald-800">{efficiency.toFixed(2)}%</p>
            </div>
        </ToolCard>
    );
};

export default EfficiencyCalculator;
