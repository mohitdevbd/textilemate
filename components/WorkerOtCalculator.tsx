
import React, { useState, useMemo } from 'react';
import { UserCheck } from 'lucide-react';
import ToolCard from './ToolCard';

const WorkerOtCalculator: React.FC = () => {
    const [basicPay, setBasicPay] = useState<string>("12000"); // Local currency
    const [otHours, setOtHours] = useState<string>("30");
    const [otRateFactor, setOtRateFactor] = useState<string>("2"); // Usually 2x basic per hour

    const otAmount = useMemo(() => {
        const basic = parseFloat(basicPay);
        const hours = parseFloat(otHours);
        const factor = parseFloat(otRateFactor);

        if (isNaN(basic) || isNaN(hours) || isNaN(factor)) return 0;
        
        // Standard calculation based on 208 working hours per month (approx)
        const hourlyBasic = basic / 208;
        return (hourlyBasic * factor) * hours;
    }, [basicPay, otHours, otRateFactor]);

    return (
        <ToolCard
            title="Worker OT Calculator"
            icon={<UserCheck className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates total Overtime (OT) payment for workers based on local labor laws (Standard: 2x basic hourly rate).</p>
                    <p className="text-[10px] text-slate-400 mt-1 italic">*Formula assumes 208 standard working hours/month.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Monthly Basic Pay</label>
                    <input type="number" value={basicPay} onChange={(e) => setBasicPay(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">OT Hours Worked</label>
                        <input type="number" value={otHours} onChange={(e) => setOtHours(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">OT Rate Factor (x)</label>
                        <input type="number" step="0.1" value={otRateFactor} onChange={(e) => setOtRateFactor(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>
                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center">
                    <span className="text-xs font-bold text-emerald-600 uppercase font-mono">Total OT Payment Due</span>
                    <p className="text-3xl font-black text-emerald-800">{otAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                    <p className="text-[10px] text-emerald-600">Basic Per Hour: {(parseFloat(basicPay)/208 || 0).toFixed(2)}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default WorkerOtCalculator;
