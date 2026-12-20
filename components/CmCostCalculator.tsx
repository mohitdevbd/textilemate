
import React, { useState, useMemo } from 'react';
import { DollarSign } from 'lucide-react';
import ToolCard from './ToolCard';

const CmCostCalculator: React.FC = () => {
    const [lineCost, setLineCost] = useState<string>("120000"); // Total monthly line cost
    const [output, setOutput] = useState<string>("15000"); // Monthly output

    const cm = useMemo(() => {
        const cost = parseFloat(lineCost);
        const out = parseFloat(output);
        if (isNaN(cost) || isNaN(out) || out <= 0) return 0;
        return cost / out;
    }, [lineCost, output]);

    return (
        <ToolCard
            title="CM Cost Calculator"
            icon={<DollarSign className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>CM (Cost of Manufacture): Calculates the per-unit making cost based on total factory/line overheads and actual production output.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Total Monthly Line Cost</label>
                    <input type="number" value={lineCost} onChange={(e) => setLineCost(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Monthly Unit Output</label>
                    <input type="number" value={output} onChange={(e) => setOutput(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="mt-6 p-4 bg-emerald-900 rounded-2xl text-white text-center shadow-xl">
                    <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest">Calculated CM cost</span>
                    <p className="text-3xl font-black mt-1">{cm.toFixed(3)}</p>
                    <span className="text-xs text-emerald-300">Per Unit (Local Currency)</span>
                </div>
            </div>
        </ToolCard>
    );
};

export default CmCostCalculator;
