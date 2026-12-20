
import React, { useState, useMemo } from 'react';
import { Scale } from 'lucide-react';
import ToolCard from './ToolCard';

const BreakEvenCalculator: React.FC = () => {
    const [fixedCosts, setFixedCosts] = useState<string>("10000"); // Monthly overhead
    const [pricePerUnit, setPricePerUnit] = useState<string>("15");
    const [variableCostPerUnit, setVariableCostPerUnit] = useState<string>("8");

    const breakEven = useMemo(() => {
        const fixed = parseFloat(fixedCosts);
        const price = parseFloat(pricePerUnit);
        const vCost = parseFloat(variableCostPerUnit);

        if (isNaN(fixed) || isNaN(price) || isNaN(vCost) || price <= vCost) return 0;
        
        // BEP = Fixed Costs / (Price - Variable Cost)
        return Math.ceil(fixed / (price - vCost));
    }, [fixedCosts, pricePerUnit, variableCostPerUnit]);

    return (
        <ToolCard
            title="Break-even Tool"
            icon={<Scale className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the number of units you need to sell to cover all your costs (Zero profit/loss point).</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Total Fixed Costs ($)</label>
                    <input type="number" value={fixedCosts} onChange={(e) => setFixedCosts(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Price / Unit ($)</label>
                        <input type="number" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Cost / Unit ($)</label>
                        <input type="number" value={variableCostPerUnit} onChange={(e) => setVariableCostPerUnit(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>
                <div className="mt-6 p-6 bg-emerald-600 rounded-2xl text-white text-center shadow-xl">
                    <span className="text-xs font-bold text-emerald-200 uppercase tracking-widest">Break-Even Point</span>
                    <p className="text-3xl font-black mt-1">{breakEven.toLocaleString()} <span className="text-sm font-normal">Units</span></p>
                    <p className="text-xs text-emerald-200 mt-1">Total Sales: ${(breakEven * parseFloat(pricePerUnit) || 0).toLocaleString()}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default BreakEvenCalculator;
