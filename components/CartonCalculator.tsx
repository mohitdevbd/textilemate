
import React, { useState, useMemo } from 'react';
import { Boxes } from 'lucide-react';
import ToolCard from './ToolCard';

const CartonCalculator: React.FC = () => {
    const [cLen, setCLen] = useState<string>("60"); // cm
    const [cWid, setCWid] = useState<string>("40");
    const [cHei, setCHei] = useState<string>("30");
    const [itLen, setItLen] = useState<string>("20");
    const [itWid, setItWid] = useState<string>("15");
    const [itHei, setItHei] = useState<string>("5");

    const capacity = useMemo(() => {
        const l = parseFloat(cLen);
        const w = parseFloat(cWid);
        const h = parseFloat(cHei);
        const il = parseFloat(itLen);
        const iw = parseFloat(itWid);
        const ih = parseFloat(itHei);

        if ([l, w, h, il, iw, ih].some(v => isNaN(v) || v <= 0)) return 0;

        // Theoretically based on volume
        const cartonVol = l * w * h;
        const itemVol = il * iw * ih;
        
        // Practical fit is harder (packing optimization), but simple volume is a start
        // Let's do simple alignment based calculation (how many fit along each dimension)
        const count1 = Math.floor(l/il) * Math.floor(w/iw) * Math.floor(h/ih);
        // We could check other orientations but simple volume / item volume is what most people look at first
        const maxVolUnits = Math.floor(cartonVol / itemVol);
        
        return { practical: count1, theoretical: maxVolUnits };
    }, [cLen, cWid, cHei, itLen, itWid, itHei]);

    return (
        <ToolCard
            title="Carton Loading Calc"
            icon={<Boxes className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p className="font-semibold">What it does:</p>
                    <p>Estimates how many individual inner boxes or items can fit inside a shipping carton based on dimensions.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Carton L (cm)</label>
                        <input type="number" value={cLen} onChange={(e) => setCLen(e.target.value)} className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Carton W</label>
                        <input type="number" value={cWid} onChange={(e) => setCWid(e.target.value)} className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Carton H</label>
                        <input type="number" value={cHei} onChange={(e) => setCHei(e.target.value)} className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded outline-none" />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Item L (cm)</label>
                        <input type="number" value={itLen} onChange={(e) => setItLen(e.target.value)} className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Item W</label>
                        <input type="number" value={itWid} onChange={(e) => setItWid(e.target.value)} className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Item H</label>
                        <input type="number" value={itHei} onChange={(e) => setItHei(e.target.value)} className="w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded outline-none" />
                    </div>
                </div>

                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                    <div className="flex justify-between items-center text-emerald-900">
                        <span className="font-medium">Practical Capacity:</span>
                        <span className="text-2xl font-bold">{typeof capacity === 'object' ? capacity.practical : 0} Pcs</span>
                    </div>
                    <p className="text-[10px] text-emerald-600 mt-1">*Theoretical Max (by volume): {typeof capacity === 'object' ? capacity.theoretical : 0} Pcs</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default CartonCalculator;
