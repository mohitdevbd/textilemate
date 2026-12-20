
import React, { useState, useMemo } from 'react';
import { Package } from 'lucide-react';
import ToolCard from './ToolCard';

const PackingCostCalculator: React.FC = () => {
    const [cartonCost, setCartonCost] = useState<string>("1.50");
    const [unitsPerCarton, setUnitsPerCarton] = useState<string>("24");
    const [polyCost, setPolyCost] = useState<string>("0.05");
    const [tapeCost, setTapeCost] = useState<string>("0.02");

    const perUnitCost = useMemo(() => {
        const c = parseFloat(cartonCost);
        const u = parseFloat(unitsPerCarton);
        const p = parseFloat(polyCost);
        const t = parseFloat(tapeCost);

        if (isNaN(c) || isNaN(u) || isNaN(p) || isNaN(t) || u <= 0) return 0;
        
        return (c / u) + p + t;
    }, [cartonCost, unitsPerCarton, polyCost, tapeCost]);

    return (
        <ToolCard
            title="Packing Cost Calc"
            icon={<Package className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Estimates the total packing material cost per unit, including master cartons, inner polybags, and consumables.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Carton Price ($)</label>
                    <input type="number" value={cartonCost} onChange={(e) => setCartonCost(e.target.value)} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded outline-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Units/Carton</label>
                    <input type="number" value={unitsPerCarton} onChange={(e) => setUnitsPerCarton(e.target.value)} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded outline-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Polybag ($)</label>
                    <input type="number" value={polyCost} onChange={(e) => setPolyCost(e.target.value)} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded outline-none" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Other Acc. ($)</label>
                    <input type="number" value={tapeCost} onChange={(e) => setTapeCost(e.target.value)} className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded outline-none" />
                </div>
            </div>
            <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-xl text-center">
                <span className="text-xs font-bold text-amber-600 uppercase">Cost Per Unit</span>
                <p className="text-3xl font-black text-amber-800">${perUnitCost.toFixed(3)}</p>
            </div>
        </ToolCard>
    );
};

export default PackingCostCalculator;
