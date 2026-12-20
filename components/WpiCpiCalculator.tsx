
import React, { useState, useMemo } from 'react';
import { Grid3X3 } from 'lucide-react';
import ToolCard from './ToolCard';

const WpiCpiCalculator: React.FC = () => {
    const [wpi, setWpi] = useState<string>("38");
    const [cpi, setCpi] = useState<string>("42");

    const stats = useMemo(() => {
        const w = parseFloat(wpi);
        const c = parseFloat(cpi);
        if (isNaN(w) || isNaN(c)) return { density: 0, covFactor: 0 };
        return {
            density: w * c,
        };
    }, [wpi, cpi]);

    return (
        <ToolCard
            title="WPI / CPI Calculator"
            icon={<Grid3X3 className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">Definitions:</p>
                    <p><strong>WPI:</strong> Wales Per Inch (Width-wise density)</p>
                    <p><strong>CPI:</strong> Courses Per Inch (Length-wise density)</p>
                    <p><strong>Stitch Density:</strong> Total loops in one square inch (WPI x CPI).</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">WPI</label>
                    <input
                        type="number"
                        value={wpi}
                        onChange={(e) => setWpi(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">CPI</label>
                    <input
                        type="number"
                        value={cpi}
                        onChange={(e) => setCpi(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 p-4 bg-violet-50 rounded-xl border border-violet-100 text-center">
                <span className="text-xs font-bold text-violet-600 uppercase">Total Stitch Density</span>
                <p className="text-2xl font-bold text-violet-800">{stats.density} <span className="text-sm font-normal">Loops/sq inch</span></p>
            </div>
        </ToolCard>
    );
};

export default WpiCpiCalculator;
