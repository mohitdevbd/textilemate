
import React, { useState, useMemo } from 'react';
import { Waves } from 'lucide-react';
import ToolCard from './ToolCard';

const WaterConsumptionCalculator: React.FC = () => {
    const [fabricWeight, setFabricWeight] = useState<string>("500");
    const [mlRatio, setMlRatio] = useState<string>("8");
    const [washes, setWashes] = useState<string>("5");

    const totalWater = useMemo(() => {
        const w = parseFloat(fabricWeight);
        const r = parseFloat(mlRatio);
        const n = parseFloat(washes);

        if (isNaN(w) || isNaN(r) || isNaN(n)) return 0;
        
        // Water per cycle = weight * ratio
        // Total = Cycle * n (assuming each wash is full ratio)
        return w * r * n;
    }, [fabricWeight, mlRatio, washes]);

    return (
        <ToolCard
            title="Water Consumption"
            icon={<Waves className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Estimates the total water usage for a dyeing batch based on fabric weight, liquor ratio, and number of process cycles (Washing, Dyeing, Neutralizing, etc.).</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Batch Weight (Kg)</label>
                        <input type="number" value={fabricWeight} onChange={(e) => setFabricWeight(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">M:L Ratio</label>
                        <input type="number" value={mlRatio} onChange={(e) => setMlRatio(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Number of Baths/Washes</label>
                    <input type="number" value={washes} onChange={(e) => setWashes(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="mt-6 p-4 bg-blue-600 rounded-xl text-white text-center shadow-lg">
                    <span className="text-xs font-bold text-blue-200 uppercase">Estimated Water Usage</span>
                    <p className="text-3xl font-black">{totalWater.toLocaleString()} <span className="text-lg font-normal">Liters</span></p>
                    <p className="text-xs text-blue-200 mt-1">≈ {(totalWater / 1000).toFixed(2)} m³</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default WaterConsumptionCalculator;
