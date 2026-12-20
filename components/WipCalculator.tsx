
import React, { useState, useMemo } from 'react';
import { Layers } from 'lucide-react';
import ToolCard from './ToolCard';

const WipCalculator: React.FC = () => {
    const [cutting, setCutting] = useState<string>("5000");
    const [sewing, setSewing] = useState<string>("2000");
    const [finishing, setFinishing] = useState<string>("1000");

    const totalWip = useMemo(() => {
        const c = parseInt(cutting, 10);
        const s = parseInt(sewing, 10);
        const f = parseInt(finishing, 10);
        if (isNaN(c) || isNaN(s) || isNaN(f)) return 0;
        return c + s + f;
    }, [cutting, sewing, finishing]);

    return (
        <ToolCard
            title="WIP Calculator"
            icon={<Layers className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Tracks the total Work In Progress (WIP) units currently in the production floor across different departments.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Cutting Floor</label>
                    <input
                        type="number"
                        value={cutting}
                        onChange={(e) => setCutting(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Sewing Lines</label>
                    <input
                        type="number"
                        value={sewing}
                        onChange={(e) => setSewing(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Finishing / Packing</label>
                    <input
                        type="number"
                        value={finishing}
                        onChange={(e) => setFinishing(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-center">
                    <span className="text-xs font-bold text-indigo-600 uppercase">Total WIP Inventory</span>
                    <p className="text-2xl font-bold text-indigo-900">{totalWip.toLocaleString()} <span className="text-sm font-normal">Units</span></p>
                </div>
            </div>
        </ToolCard>
    );
};

export default WipCalculator;
