
import React, { useState, useMemo } from 'react';
import { Plane } from 'lucide-react';
import ToolCard from './ToolCard';

const ShipmentEtaCalculator: React.FC = () => {
    const [depDate, setDepDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [transitDays, setTransitDays] = useState<string>("35");

    const arrivalDate = useMemo(() => {
        const date = new Date(depDate);
        const days = parseInt(transitDays, 10);
        if (isNaN(date.getTime()) || isNaN(days)) return "Invalid Data";
        
        date.setDate(date.getDate() + days);
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    }, [depDate, transitDays]);

    return (
        <ToolCard
            title="Shipment ETA Tool"
            icon={<Plane className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the expected arrival date at the destination port based on departure date and transit lead time.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Departure Date (ETD)</label>
                    <input type="date" value={depDate} onChange={(e) => setDepDate(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Transit Days</label>
                    <input type="number" value={transitDays} onChange={(e) => setTransitDays(e.target.value)} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="mt-8 p-6 bg-gradient-to-tr from-sky-600 to-blue-700 rounded-2xl text-white text-center shadow-xl border border-white/10">
                    <span className="text-xs font-bold text-sky-100 uppercase tracking-widest">Expected Arrival (ETA)</span>
                    <p className="text-2xl font-black mt-2 font-display">{arrivalDate}</p>
                </div>
            </div>
        </ToolCard>
    );
};

export default ShipmentEtaCalculator;
