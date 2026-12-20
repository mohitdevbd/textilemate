
import React, { useState, useMemo } from 'react';
import { CreditCard } from 'lucide-react';
import ToolCard from './ToolCard';

const BankChargeCalculator: React.FC = () => {
    const [amount, setAmount] = useState<string>("25000");
    const [chargePercent, setChargePercent] = useState<string>("0.5");
    const [fixedFees, setFixedFees] = useState<string>("50");

    const total = useMemo(() => {
        const val = parseFloat(amount);
        const p = parseFloat(chargePercent);
        const f = parseFloat(fixedFees);
        if (isNaN(val) || isNaN(p) || isNaN(f)) return 0;
        return (val * (p / 100)) + f;
    }, [amount, chargePercent, fixedFees]);

    return (
        <ToolCard
            title="LC & Bank Charges"
            icon={<CreditCard className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Estimates the total bank commission and processing fees for opening or handling Letters of Credit (LC).</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Transaction Amount ($)</label>
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Comm. Rate (%)</label>
                        <input type="number" value={chargePercent} onChange={(e) => setChargePercent(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Fixed Fees ($)</label>
                        <input type="number" value={fixedFees} onChange={(e) => setFixedFees(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>
                <div className="mt-6 p-4 bg-slate-900 rounded-xl text-center text-white shadow-lg">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Charges</span>
                    <p className="text-3xl font-black text-white">${total.toLocaleString()}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default BankChargeCalculator;
