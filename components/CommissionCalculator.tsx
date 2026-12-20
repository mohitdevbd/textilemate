
import React, { useState, useMemo } from 'react';
import { TrendingUp } from 'lucide-react';
import ToolCard from './ToolCard';

const CommissionCalculator: React.FC = () => {
    const [orderValue, setOrderValue] = useState<string>("50000");
    const [rate, setRate] = useState<string>("2.5"); // %

    const commission = useMemo(() => {
        const val = parseFloat(orderValue);
        const r = parseFloat(rate);
        if (isNaN(val) || isNaN(r)) return 0;
        return val * (r / 100);
    }, [orderValue, rate]);

    return (
        <ToolCard
            title="Commission Calc"
            icon={<TrendingUp className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the agent or trade commission based on a percentage of the total order value.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Total Order Value ($)</label>
                    <input type="number" value={orderValue} onChange={(e) => setOrderValue(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Commission Rate (%)</label>
                    <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-center">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Total Commission Payable</span>
                    <p className="text-3xl font-black text-indigo-900">${commission.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default CommissionCalculator;
