
import React, { useState, useMemo } from 'react';
import { Ship } from 'lucide-react';
import ToolCard from './ToolCard';

const ExportCostSheet: React.FC = () => {
    const [exFactory, setExFactory] = useState<string>("5.50");
    const [freight, setFreight] = useState<string>("0.50");
    const [insurance, setInsurance] = useState<string>("0.05");
    const [otherCharges, setOtherCharges] = useState<string>("0.15");

    const costs = useMemo(() => {
        const ex = parseFloat(exFactory);
        const fr = parseFloat(freight);
        const ins = parseFloat(insurance);
        const oth = parseFloat(otherCharges);

        if (isNaN(ex) || isNaN(fr) || isNaN(ins) || isNaN(oth)) return { fob: 0, cif: 0 };

        const fob = ex + oth;
        const cif = fob + fr + ins;

        return { fob, cif };
    }, [exFactory, freight, insurance, otherCharges]);

    return (
        <ToolCard
            title="Export Cost Sheet"
            icon={<Ship className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p><strong>Ex-Factory:</strong> Cost at factory gate.</p>
                    <p><strong>FOB:</strong> Free On Board (Ex-Factory + Local Transport + Port Charges).</p>
                    <p><strong>CIF:</strong> Cost, Insurance, and Freight (FOB + Sea/Air Freight + Insurance).</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Ex-Factory ($)</label>
                        <input type="number" value={exFactory} onChange={(e) => setExFactory(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Local/Port Charges ($)</label>
                        <input type="number" value={otherCharges} onChange={(e) => setOtherCharges(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Intl Freight ($)</label>
                        <input type="number" value={freight} onChange={(e) => setFreight(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Insurance ($)</label>
                        <input type="number" value={insurance} onChange={(e) => setInsurance(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>

                <div className="mt-6 flex gap-4">
                    <div className="flex-1 p-4 bg-blue-50 border border-blue-100 rounded-xl text-center">
                        <span className="text-xs font-bold text-blue-600 uppercase">FOB Price</span>
                        <p className="text-xl font-bold text-blue-800">${costs.fob.toFixed(2)}</p>
                    </div>
                    <div className="flex-1 p-4 bg-indigo-600 rounded-xl border border-indigo-700 text-white text-center shadow-lg">
                        <span className="text-xs font-bold text-indigo-200 uppercase font-mono">CIF Price</span>
                        <p className="text-xl font-bold font-mono">${costs.cif.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default ExportCostSheet;
