
import React, { useState, useMemo } from 'react';
import { Package } from 'lucide-react';
import ToolCard from './ToolCard';

const YarnRequirementCalculator: React.FC = () => {
    const [fabricQty, setFabricQty] = useState<string>("5000"); // Kg
    const [wastagePercent, setWastagePercent] = useState<string>("5"); // %
    const [extraPercent, setExtraPercent] = useState<string>("2"); // Buffer %

    const yarnNeeded = useMemo(() => {
        const qty = parseFloat(fabricQty);
        const waste = parseFloat(wastagePercent);
        const extra = parseFloat(extraPercent);

        if (isNaN(qty) || isNaN(waste) || isNaN(extra)) return 0;

        const totalLoss = waste + extra;
        return qty * (1 + (totalLoss / 100));
    }, [fabricQty, wastagePercent, extraPercent]);

    return (
        <ToolCard
            title="Yarn Requirement"
            icon={<Package className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">What it does:</p>
                    <p>Calculates the total amount of yarn to be purchased/issued to meet a fabric production order, including knitting/weaving wastage and buffer.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Fabric Order Qty (Kg)</label>
                        <input
                            type="number"
                            value={fabricQty}
                            onChange={(e) => setFabricQty(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Process Wastage (%)</label>
                        <input
                            type="number"
                            value={wastagePercent}
                            onChange={(e) => setWastagePercent(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Extra Buffer (%)</label>
                        <input
                            type="number"
                            value={extraPercent}
                            onChange={(e) => setExtraPercent(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 mt-6">
                    <div className="flex justify-between items-center text-orange-900">
                        <span className="font-medium">Total Yarn Required:</span>
                        <span className="text-2xl font-bold">{yarnNeeded.toFixed(2)} Kg</span>
                    </div>
                    <div className="mt-2 text-xs text-orange-700 space-y-1">
                        <p>Fabric Qty: {fabricQty} Kg</p>
                        <p>Calculated Allowance: {(yarnNeeded - parseFloat(fabricQty) || 0).toFixed(2)} Kg</p>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default YarnRequirementCalculator;
