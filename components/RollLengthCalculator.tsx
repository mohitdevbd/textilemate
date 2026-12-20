
import React, { useState, useMemo } from 'react';
import { Ruler } from 'lucide-react';
import ToolCard from './ToolCard';

const RollLengthCalculator: React.FC = () => {
    const [weight, setWeight] = useState<string>("20"); // Kg
    const [gsm, setGsm] = useState<string>("180");
    const [width, setWidth] = useState<string>("68"); // Inches

    const length = useMemo(() => {
        const wKg = parseFloat(weight);
        const g = parseFloat(gsm);
        const wInch = parseFloat(width);

        if (isNaN(wKg) || isNaN(g) || isNaN(wInch) || g <= 0 || wInch <= 0) return 0;
        
        // Width in meters
        const wMeters = wInch * 0.0254;
        // Weight in grams
        const wGrams = wKg * 1000;
        
        // Grams = Length(m) * Width(m) * GSM
        // Length(m) = Grams / (Width(m) * GSM)
        return wGrams / (wMeters * g);
    }, [weight, gsm, width]);

    return (
        <ToolCard
            title="Roll Length Calculator"
            icon={<Ruler className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the total linear meters of fabric in a roll when Weight, GSM, and Width are known.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Roll weight (Kg)</label>
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">GSM</label>
                        <input
                            type="number"
                            value={gsm}
                            onChange={(e) => setGsm(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Width (Inches)</label>
                        <input
                            type="number"
                            value={width}
                            onChange={(e) => setWidth(e.target.value)}
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                        />
                    </div>
                </div>
                <div className="mt-6 p-4 bg-indigo-600 rounded-xl text-white shadow-lg text-center">
                    <span className="text-xs font-bold text-indigo-200 uppercase">Calculated Length</span>
                    <p className="text-3xl font-black">{length.toFixed(2)} <span className="text-lg font-normal">Meters</span></p>
                    <p className="text-xs text-indigo-200 mt-1">≈ {(length * 1.09361).toFixed(2)} Yards</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default RollLengthCalculator;
