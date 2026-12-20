
import React, { useState, useMemo } from 'react';
import { Hash } from 'lucide-react';
import ToolCard from './ToolCard';

const TpiCalculator: React.FC = () => {
    const [tpm, setTpm] = useState<string>("800");
    const [count, setCount] = useState<string>("30");

    const tpi = useMemo(() => {
        const t = parseFloat(tpm);
        if (isNaN(t)) return 0;
        return t / 25.4;
    }, [tpm]);

    const tm = useMemo(() => {
        const t = tpi;
        const c = parseFloat(count);
        if (isNaN(c) || c <= 0) return 0;
        return t / Math.sqrt(c);
    }, [tpi, count]);

    return (
        <ToolCard
            title="Twist Per Inch (TPI)"
            icon={<Hash className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">What it does:</p>
                    <p>Calculates TPI from TPM (Twist Per Meter) and also determines the Twist Multiplier (TM) for a given yarn count.</p>
                </div>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Twist Per Meter (TPM)</label>
                    <input
                        type="number"
                        value={tpm}
                        onChange={(e) => setTpm(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Yarn Count (Ne)</label>
                    <input
                        type="number"
                        value={count}
                        onChange={(e) => setCount(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 text-center">
                    <span className="text-xs font-bold text-blue-600 uppercase">TPI</span>
                    <p className="text-2xl font-bold text-blue-800">{tpi.toFixed(2)}</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 text-center">
                    <span className="text-xs font-bold text-indigo-600 uppercase">Twist Multiplier (TM)</span>
                    <p className="text-2xl font-bold text-indigo-800">{tm.toFixed(2)}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default TpiCalculator;
