
import React, { useState, useMemo } from 'react';
import { TrendingDown } from 'lucide-react';
import ToolCard from './ToolCard';

const WidthLossCalculator: React.FC = () => {
    const [greyWidth, setGreyWidth] = useState<string>("72");
    const [finishWidth, setFinishWidth] = useState<string>("68");

    const loss = useMemo(() => {
        const g = parseFloat(greyWidth);
        const f = parseFloat(finishWidth);
        if (isNaN(g) || isNaN(f) || g <= 0) return 0;
        return ((g - f) / g) * 100;
    }, [greyWidth, finishWidth]);

    return (
        <ToolCard
            title="Fabric Width Loss"
            icon={<TrendingDown className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the percentage of width reduction from Grey fabric to Finished fabric during processing.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Grey Width (Inch)</label>
                    <input
                        type="number"
                        value={greyWidth}
                        onChange={(e) => setGreyWidth(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Finish Width (Inch)</label>
                    <input
                        type="number"
                        value={finishWidth}
                        onChange={(e) => setFinishWidth(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 p-4 bg-orange-50 border border-orange-100 rounded-xl text-center">
                <span className="text-xs font-bold text-orange-600 uppercase">Width Loss Percentage</span>
                <p className="text-3xl font-black text-orange-800">{loss.toFixed(2)}%</p>
            </div>
        </ToolCard>
    );
};

export default WidthLossCalculator;
