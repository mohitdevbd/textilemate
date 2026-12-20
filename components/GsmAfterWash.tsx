
import React, { useState, useMemo } from 'react';
import { Droplets } from 'lucide-react';
import ToolCard from './ToolCard';

const GsmAfterWash: React.FC = () => {
    const [greyGsm, setGreyGsm] = useState<string>("180");
    const [shrinkage, setShrinkage] = useState<string>("5"); // %

    const finishGsm = useMemo(() => {
        const g = parseFloat(greyGsm);
        const s = parseFloat(shrinkage);
        if (isNaN(g) || isNaN(s)) return 0;
        
        // GSM increases as fabric shrinks (area reduction)
        // Formula: Finish GSM = Grey GSM / (1 - Shrinkage/100)
        // Actually area reduction: GSM_f = GSM_g * (1 / (1-shrink_l)*(1-shrink_w))
        // Simplified prediction for 1D shrinkage often used in quick estimates:
        return g / (1 - (s / 100));
    }, [greyGsm, shrinkage]);

    return (
        <ToolCard
            title="GSM After Wash"
            icon={<Droplets className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Predicts the finished/washed GSM of a fabric based on its Grey GSM and expected shrinkage percentage.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Grey GSM</label>
                    <input type="number" value={greyGsm} onChange={(e) => setGreyGsm(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Shrinkage %</label>
                    <input type="number" value={shrinkage} onChange={(e) => setShrinkage(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
            </div>
            <div className="mt-6 p-4 bg-sky-900 rounded-2xl text-white text-center shadow-lg">
                <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">Predicted Finish GSM</span>
                <p className="text-4xl font-black mt-1">{Math.round(finishGsm)}</p>
                <span className="text-sm text-sky-200">g/m²</span>
            </div>
        </ToolCard>
    );
};

export default GsmAfterWash;
