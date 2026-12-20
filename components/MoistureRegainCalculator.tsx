
import React, { useState, useMemo } from 'react';
import { CloudRain } from 'lucide-react';
import ToolCard from './ToolCard';

const MoistureRegainCalculator: React.FC = () => {
    const [dryWeight, setDryWeight] = useState<string>("100");
    const [moistWeight, setMoistWeight] = useState<string>("108.5");

    const stats = useMemo(() => {
        const dry = parseFloat(dryWeight);
        const moist = parseFloat(moistWeight);
        if (isNaN(dry) || isNaN(moist) || dry <= 0) return { regain: 0, content: 0 };

        const regain = ((moist - dry) / dry) * 100;
        const content = ((moist - dry) / moist) * 100;

        return { regain, content };
    }, [dryWeight, moistWeight]);

    return (
        <ToolCard
            title="Moisture Regain/Content"
            icon={<CloudRain className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">Definitions:</p>
                    <p><strong>Moisture Regain:</strong> Weight of water expressed as % of OVEN DRY weight.</p>
                    <p><strong>Moisture Content:</strong> Weight of water expressed as % of TOTAL weight.</p>
                </div>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Oven Dry Weight (g/Kg)</label>
                    <input
                        type="number"
                        value={dryWeight}
                        onChange={(e) => setDryWeight(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Moist/Total Weight (g/Kg)</label>
                    <input
                        type="number"
                        value={moistWeight}
                        onChange={(e) => setMoistWeight(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-sky-50 rounded-xl border border-sky-100">
                    <span className="text-xs font-bold text-sky-600 uppercase">Moisture Regain</span>
                    <p className="text-2xl font-bold text-sky-800">{stats.regain.toFixed(2)}%</p>
                </div>
                <div className="p-4 bg-teal-50 rounded-xl border border-teal-100">
                    <span className="text-xs font-bold text-teal-600 uppercase">Moisture Content</span>
                    <p className="text-2xl font-bold text-teal-800">{stats.content.toFixed(2)}%</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default MoistureRegainCalculator;
