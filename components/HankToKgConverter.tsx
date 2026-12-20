
import React, { useState, useMemo } from 'react';
import { RefreshCw } from 'lucide-react';
import ToolCard from './ToolCard';

const HankToKgConverter: React.FC = () => {
    const [hanks, setHanks] = useState<string>("100");
    const [count, setCount] = useState<string>("30");

    const kg = useMemo(() => {
        const h = parseFloat(hanks);
        const c = parseFloat(count);
        if (isNaN(h) || isNaN(c) || c <= 0) return 0;
        // Formula: Weight in lbs = Hanks / Count
        // Weight in Kg = (Hanks / Count) * 0.453592
        return (h / c) * 0.453592;
    }, [hanks, count]);

    return (
        <ToolCard
            title="Hank to KG Converter"
            icon={<RefreshCw className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Converts quantity from Hanks (Cotton English Count system) to Kilograms.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Quantity (Hanks)</label>
                    <input
                        type="number"
                        value={hanks}
                        onChange={(e) => setHanks(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Yarn Count (Ne)</label>
                    <input
                        type="number"
                        value={count}
                        onChange={(e) => setCount(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl text-center">
                <span className="text-xs font-bold text-blue-600 uppercase">Equivalent Weight</span>
                <p className="text-3xl font-black text-blue-800">{kg.toFixed(3)} <span className="text-lg font-normal">Kg</span></p>
            </div>
        </ToolCard>
    );
};

export default HankToKgConverter;
