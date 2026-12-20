
import React, { useState, useMemo } from 'react';
import { PieChart } from 'lucide-react';
import ToolCard from './ToolCard';

const BlendRatioCalculator: React.FC = () => {
    const [ratio1, setRatio1] = useState<string>("65");
    const [ratio2, setRatio2] = useState<string>("35");
    const [fiber1, setFiber1] = useState<string>("Polyester");
    const [fiber2, setFiber2] = useState<string>("Cotton");
    const [totalWeight, setTotalWeight] = useState<string>("1000");

    const weights = useMemo(() => {
        const r1 = parseFloat(ratio1);
        const r2 = parseFloat(ratio2);
        const total = parseFloat(totalWeight);

        if (isNaN(r1) || isNaN(r2) || isNaN(total)) return { w1: 0, w2: 0 };
        
        const sum = r1 + r2;
        if (sum === 0) return { w1: 0, w2: 0 };

        return {
            w1: (r1 / sum) * total,
            w2: (r2 / sum) * total
        };
    }, [ratio1, ratio2, totalWeight]);

    return (
        <ToolCard
            title="Blend Ratio Calculator"
            icon={<PieChart className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">What it does:</p>
                    <p>Calculates the individual fiber weights required for a blended fabric or yarn order based on the blend ratio percentage.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Fiber 1 Name</label>
                        <input
                            type="text"
                            value={fiber1}
                            onChange={(e) => setFiber1(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Fiber 2 Name</label>
                        <input
                            type="text"
                            value={fiber2}
                            onChange={(e) => setFiber2(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Ratio 1 (%)</label>
                        <input
                            type="number"
                            value={ratio1}
                            onChange={(e) => setRatio1(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Ratio 2 (%)</label>
                        <input
                            type="number"
                            value={ratio2}
                            onChange={(e) => setRatio2(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Total Order weight (Kg)</label>
                    <input
                        type="number"
                        value={totalWeight}
                        onChange={(e) => setTotalWeight(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>

                <div className="mt-4 p-4 bg-slate-900 rounded-xl text-white space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-slate-400">{fiber1}:</span>
                        <span className="font-mono text-lg font-bold">{weights.w1.toFixed(2)} Kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-slate-400">{fiber2}:</span>
                        <span className="font-mono text-lg font-bold">{weights.w2.toFixed(2)} Kg</span>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default BlendRatioCalculator;
