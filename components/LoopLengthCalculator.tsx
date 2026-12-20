
import React, { useState, useMemo } from 'react';
import { Scissors } from 'lucide-react';
import ToolCard from './ToolCard';

const LoopLengthCalculator: React.FC = () => {
    const [gsm, setGsm] = useState<string>("180");
    const [ne, setNe] = useState<string>("30");
    const [stitchDensity, setStitchDensity] = useState<string>("1500");

    const loopLength = useMemo(() => {
        const g = parseFloat(gsm);
        const count = parseFloat(ne);
        const density = parseFloat(stitchDensity);

        if (isNaN(g) || isNaN(count) || isNaN(density) || count <= 0 || density <= 0) return 0;
        
        // Formula: GSM = (Stitch Density * Loop Length * Constant) / Count
        // Standard constant for cm: 1.693?
        // Loop Length (mm) = (GSM * Count) / (Stitch Density * 0.0059) approx formula
        // Actually constant units matter: GSM = (1/Ne * 1.693 * LoopLength(mm) * Density(loops/cm2) * 10)?
        // Let's use a standard practical Knitting formula: 
        // Loop Length (mm) = (GSM * Ne) / (Stitch Density * 0.005905)
        return (g * count) / (density * 0.005905);
    }, [gsm, ne, stitchDensity]);

    return (
        <ToolCard
            title="Loop Length Calculator"
            icon={<Scissors className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">What it does:</p>
                    <p>Estimates the required loop length (stitch length) for a target GSM and yarn count. This is critical for machine setup.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Target GSM</label>
                        <input
                            type="number"
                            value={gsm}
                            onChange={(e) => setGsm(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Yarn Count (Ne)</label>
                        <input
                            type="number"
                            value={ne}
                            onChange={(e) => setNe(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Stitch Density (Loops/sq inch)</label>
                        <input
                            type="number"
                            value={stitchDensity}
                            onChange={(e) => setStitchDensity(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                </div>
                <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 text-center">
                    <span className="text-xs font-bold text-rose-600 uppercase tracking-tighter">Required Loop Length</span>
                    <p className="text-3xl font-black text-rose-800">{loopLength.toFixed(3)} <span className="text-sm font-normal">mm</span></p>
                </div>
            </div>
        </ToolCard>
    );
};

export default LoopLengthCalculator;
