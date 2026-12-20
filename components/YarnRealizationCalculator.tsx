
import React, { useState, useMemo } from 'react';
import { Leaf } from 'lucide-react';
import ToolCard from './ToolCard';

const YarnRealizationCalculator: React.FC = () => {
    const [cottonWeight, setCottonWeight] = useState<string>("1000");
    const [wastePercent, setWastePercent] = useState<string>("15");

    const stats = useMemo(() => {
        const cotton = parseFloat(cottonWeight);
        const waste = parseFloat(wastePercent);
        if (isNaN(cotton) || isNaN(waste)) return { yarn: 0, waste: 0 };

        const wasteKg = cotton * (waste / 100);
        const yarnKg = cotton - wasteKg;

        return { yarn: yarnKg, waste: wasteKg };
    }, [cottonWeight, wastePercent]);

    return (
        <ToolCard
            title="Yarn Realization"
            icon={<Leaf className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the actual yarn output (net weight) from raw cotton after accounting for spinning process waste.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Raw Cotton (Kg)</label>
                    <input
                        type="number"
                        value={cottonWeight}
                        onChange={(e) => setCottonWeight(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Total Waste (%)</label>
                    <input
                        type="number"
                        value={wastePercent}
                        onChange={(e) => setWastePercent(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 flex gap-4">
                <div className="flex-1 p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">Net Yarn</span>
                    <p className="text-2xl font-bold text-emerald-800">{stats.yarn.toFixed(2)} Kg</p>
                </div>
                <div className="flex-1 p-4 bg-orange-50 rounded-xl border border-orange-100 text-center">
                    <span className="text-[10px] font-bold text-orange-600 uppercase">Waste weight</span>
                    <p className="text-2xl font-bold text-orange-800">{stats.waste.toFixed(2)} Kg</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default YarnRealizationCalculator;
