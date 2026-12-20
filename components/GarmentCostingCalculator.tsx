
import React, { useState, useMemo } from 'react';
import { Shirt } from 'lucide-react';
import ToolCard from './ToolCard';

const GarmentCostingCalculator: React.FC = () => {
    const [fabricCost, setFabricCost] = useState<string>("3.50");
    const [trimsCost, setTrimsCost] = useState<string>("0.80");
    const [cmCost, setCmCost] = useState<string>("1.20");
    const [washCost, setWashCost] = useState<string>("0.50");
    const [overheadCost, setOverheadCost] = useState<string>("0.30");
    const [profit, setProfit] = useState<string>("15");

    const { totalCost, fobPrice } = useMemo(() => {
        const costs = [fabricCost, trimsCost, cmCost, washCost, overheadCost, profit].map(parseFloat);
        if (costs.some(val => isNaN(val))) {
            return { totalCost: 0, profitAmount: 0, fobPrice: 0 };
        }
        const [f, t, cm, w, o, p] = costs;
        const total = f + t + cm + w + o;
        const profitAmt = total * (p / 100);
        const fob = total + profitAmt;
        return { totalCost: total, profitAmount: profitAmt, fobPrice: fob };
    }, [fabricCost, trimsCost, cmCost, washCost, overheadCost, profit]);

    return (
        <ToolCard title="Garment Cost & FOB" icon={<Shirt className="h-6 w-6" />}
        helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the total cost of a single garment and determines its FOB (Free On Board) price by adding a profit margin. FOB is the price quoted to the buyer that includes all costs up to loading the goods onto a shipping vessel.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter all per-garment costs in USD: Fabric, Trims, CM (Cut & Make), Washing, and Overheads.</li>
            <li>Enter your desired Profit margin as a percentage.</li>
            <li>The tool will calculate the Total Cost and the final FOB Price per garment.</li>
          </ol>
        </div>
      }
        >
            <div className="space-y-2">
                <div className="grid grid-cols-3 gap-2">
                    <label className="text-sm font-medium text-slate-600 col-span-2 self-center">Fabric Cost ($)</label>
                    <input type="number" value={fabricCost} onChange={e => setFabricCost(e.target.value)} className="w-full p-1.5 border rounded-md bg-white text-right focus:ring-2 focus:ring-teal-500"/>
                    
                    <label className="text-sm font-medium text-slate-600 col-span-2 self-center">Trims Cost ($)</label>
                    <input type="number" value={trimsCost} onChange={e => setTrimsCost(e.target.value)} className="w-full p-1.5 border rounded-md bg-white text-right focus:ring-2 focus:ring-teal-500"/>

                    <label className="text-sm font-medium text-slate-600 col-span-2 self-center">CM Cost ($)</label>
                    <input type="number" value={cmCost} onChange={e => setCmCost(e.target.value)} className="w-full p-1.5 border rounded-md bg-white text-right focus:ring-2 focus:ring-teal-500"/>

                    <label className="text-sm font-medium text-slate-600 col-span-2 self-center">Washing Cost ($)</label>
                    <input type="number" value={washCost} onChange={e => setWashCost(e.target.value)} className="w-full p-1.5 border rounded-md bg-white text-right focus:ring-2 focus:ring-teal-500"/>

                    <label className="text-sm font-medium text-slate-600 col-span-2 self-center">Overheads ($)</label>
                    <input type="number" value={overheadCost} onChange={e => setOverheadCost(e.target.value)} className="w-full p-1.5 border rounded-md bg-white text-right focus:ring-2 focus:ring-teal-500"/>

                    <label className="text-sm font-medium text-slate-600 col-span-2 self-center">Profit (%)</label>
                    <input type="number" value={profit} onChange={e => setProfit(e.target.value)} className="w-full p-1.5 border rounded-md bg-white text-right focus:ring-2 focus:ring-teal-500"/>
                </div>

                <div className="space-y-2 pt-2">
                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md">
                        <span className="text-sm font-medium text-slate-700">Total Cost</span>
                        <span className="text-sm font-semibold text-slate-800">${totalCost.toFixed(3)}</span>
                    </div>
                    <div className="flex justify-between items-center bg-teal-50 p-3 rounded-md border border-teal-200">
                        <span className="text-sm font-bold text-teal-800">FOB Price</span>
                        <span className="text-lg font-bold text-teal-700">${fobPrice.toFixed(3)}</span>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default GarmentCostingCalculator;
