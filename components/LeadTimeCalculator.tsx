
import React, { useState, useMemo } from 'react';
import { Calendar } from 'lucide-react';
import ToolCard from './ToolCard';

const LeadTimeCalculator: React.FC = () => {
    const [orderDate, setOrderDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [shipDate, setShipDate] = useState<string>(new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    const leadTimeDays = useMemo(() => {
        const start = new Date(orderDate).getTime();
        const end = new Date(shipDate).getTime();
        
        if (isNaN(start) || isNaN(end)) return 0;
        
        const diff = end - start;
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }, [orderDate, shipDate]);

    return (
        <ToolCard
            title="Lead Time Calculator"
            icon={<Calendar className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600">
                    <p>Calculates the total number of days between order confirmation and final shipment.</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Order Date</label>
                    <input
                        type="date"
                        value={orderDate}
                        onChange={(e) => setOrderDate(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">Shipment Date</label>
                    <input
                        type="date"
                        value={shipDate}
                        onChange={(e) => setShipDate(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="mt-6 p-4 bg-slate-900 rounded-xl text-center">
                    <span className="text-xs font-bold text-slate-400 uppercase">Total Lead Time</span>
                    <p className="text-3xl font-black text-white">{leadTimeDays} <span className="text-lg font-normal text-slate-400">Days</span></p>
                </div>
            </div>
        </ToolCard>
    );
};

export default LeadTimeCalculator;
