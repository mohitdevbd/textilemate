
import React, { useState, useMemo } from 'react';
import { ShoppingCart } from 'lucide-react';
import ToolCard from './ToolCard';

const MOQCalculator: React.FC = () => {
    const [fixedSetupCost, setFixedSetupCost] = useState<string>("500");
    const [variableCostPerUnit, setVariableCostPerUnit] = useState<string>("5");
    const [targetPrice, setTargetPrice] = useState<string>("7");
    const [targetProfit, setTargetProfit] = useState<string>("20"); // 20%

    const moq = useMemo(() => {
        const setup = parseFloat(fixedSetupCost);
        const vCost = parseFloat(variableCostPerUnit);
        const price = parseFloat(targetPrice);
        const profit = parseFloat(targetProfit);

        if (isNaN(setup) || isNaN(vCost) || isNaN(price) || isNaN(profit) || price <= vCost) return 0;
        
        // Price * (1 - Profit%) = CostPerUnit
        // TotalCost = Setup + (Units * vCost)
        // TotalRevenue = Units * Price
        // Profit = Revenue - Cost
        // Revenue * (1 - Profit%) = Cost
        // (Units * Price) * (1 - profit/100) = Setup + Units * vCost
        // Units * Price * (1 - profit/100) - Units * vCost = Setup
        // Units * [Price * (1 - profit/100) - vCost] = Setup
        
        const effectivePrice = price * (1 - profit / 100);
        const denom = effectivePrice - vCost;
        if (denom <= 0) return Infinity;

        return Math.ceil(setup / denom);
    }, [fixedSetupCost, variableCostPerUnit, targetPrice, targetProfit]);

    return (
        <ToolCard
            title="MOQ Calculator"
            icon={<ShoppingCart className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the Minimum Order Quantity (MOQ) required to achieve a target profit margin, considering fixed setup costs (dyeing machine startup, screen making, etc.).</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Fixed Setup Cost ($)</label>
                        <input type="number" value={fixedSetupCost} onChange={(e) => setFixedSetupCost(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Unit Var. Cost ($)</label>
                        <input type="number" value={variableCostPerUnit} onChange={(e) => setVariableCostPerUnit(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Target Price ($)</label>
                        <input type="number" value={targetPrice} onChange={(e) => setTargetPrice(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Target Profit (%)</label>
                        <input type="number" value={targetProfit} onChange={(e) => setTargetProfit(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>
                <div className="mt-6 p-4 bg-blue-900 rounded-2xl text-white shadow-xl text-center">
                    <span className="text-xs font-bold text-blue-300 uppercase tracking-widest tracking-tighter">Required MOQ</span>
                    <p className="text-4xl font-black mt-1">{moq === Infinity ? "Invalid Input" : moq.toLocaleString()}</p>
                    <span className="text-sm font-medium text-blue-300">Units</span>
                </div>
            </div>
        </ToolCard>
    );
};

export default MOQCalculator;
