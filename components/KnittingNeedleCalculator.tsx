
import React, { useState, useMemo } from 'react';
import { MousePointer2 } from 'lucide-react';
import ToolCard from './ToolCard';

const KnittingNeedleCalculator: React.FC = () => {
    const [dia, setDia] = useState<string>("30");
    const [gauge, setGauge] = useState<string>("24");

    const needles = useMemo(() => {
        const d = parseFloat(dia);
        const g = parseFloat(gauge);
        if (isNaN(d) || isNaN(g)) return 0;
        
        // Formula: Total Needles = π * Dia * Gauge
        return Math.floor(Math.PI * d * g);
    }, [dia, gauge]);

    return (
        <ToolCard
            title="Knitting Needle Calc"
            icon={<MousePointer2 className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the total number of needles in a circular knitting machine based on its Diameter and Gauge.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Machine Dia (Inch)</label>
                    <input type="number" value={dia} onChange={(e) => setDia(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Machine Gauge (G)</label>
                    <input type="number" value={gauge} onChange={(e) => setGauge(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
            </div>
            <div className="mt-6 p-4 bg-slate-100 rounded-xl border border-slate-200 text-center">
                <span className="text-xs font-bold text-slate-500 uppercase">Total Needle Count</span>
                <p className="text-3xl font-black text-slate-800">{needles.toLocaleString()}</p>
            </div>
        </ToolCard>
    );
};

export default KnittingNeedleCalculator;
