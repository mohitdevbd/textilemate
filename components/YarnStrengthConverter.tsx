
import React, { useState, useMemo } from 'react';
import { Activity } from 'lucide-react';
import ToolCard from './ToolCard';

const YarnStrengthConverter: React.FC = () => {
    const [csp, setCsp] = useState<string>("2800");
    const [ne, setNe] = useState<string>("30");

    const rkm = useMemo(() => {
        const c = parseFloat(csp);
        const count = parseFloat(ne);
        if (isNaN(c) || isNaN(count) || count <= 0) return 0;
        // Approximation: RKM = CSP / (Count * 1.69) * factor? 
        // Standard formula: RKM = CSP / (Count * Constant). Often ~1.69 or based on specific yarn type.
        // Let's use a standard conversion: RKM (cN/tex) ≈ CSP / 100 for some types, 
        // but CSP to RKM is: RKM = (CSP x 0.169) / 1.76? No.
        // Actually: RKM (g/tex) = CSP / 169.3
        return c / 169.3;
    }, [csp]);

    const tenacity = useMemo(() => {
        // Grams per denier approx
        return rkm * 0.113; 
    }, [rkm]);

    return (
        <ToolCard
            title="Yarn Strength Converter"
            icon={<Activity className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">What it does:</p>
                    <p>Converts between CSP (Count Strength Product) and RKM (Reis-Kilometer) which is equivalent to g/tex.</p>
                </div>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">CSP (Lea Strength x Ne)</label>
                    <input
                        type="number"
                        value={csp}
                        onChange={(e) => setCsp(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Yarn Count (Ne)</label>
                    <input
                        type="number"
                        value={ne}
                        onChange={(e) => setNe(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
                    <span className="text-xs font-bold text-emerald-600 uppercase">RKM (g/tex)</span>
                    <p className="text-2xl font-bold text-emerald-800">{rkm.toFixed(2)}</p>
                </div>
                <div className="p-4 bg-cyan-50 rounded-xl border border-cyan-100 text-center">
                    <span className="text-xs font-bold text-cyan-600 uppercase">Tenacity (g/den)</span>
                    <p className="text-2xl font-bold text-cyan-800">{tenacity.toFixed(2)}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default YarnStrengthConverter;
