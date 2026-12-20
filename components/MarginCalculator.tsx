
import React, { useState, useMemo } from 'react';
import { DollarSign } from 'lucide-react';
import ToolCard from './ToolCard';

const MarginCalculator: React.FC = () => {
    const [cost, setCost] = useState<string>("100");
    const [price, setPrice] = useState<string>("120");

    const stats = useMemo(() => {
        const c = parseFloat(cost);
        const p = parseFloat(price);
        if (isNaN(c) || isNaN(p) || p <= 0) return { margin: 0, markup: 0, profit: 0 };

        const profit = p - c;
        const margin = (profit / p) * 100;
        const markup = (profit / c) * 100;

        return { margin, markup, profit };
    }, [cost, price]);

    return (
        <ToolCard
            title="Profit & Margin Calc"
            icon={<DollarSign className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p><strong>Margin:</strong> Profit as a % of Selling Price.</p>
                    <p><strong>Markup:</strong> Profit as a % of Cost Price.</p>
                </div>
            }
        >
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Cost Price ($)</label>
                    <input
                        type="number"
                        value={cost}
                        onChange={(e) => setCost(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Selling Price ($)</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                    />
                </div>
            </div>
            <div className="mt-6 space-y-4">
                <div className="p-4 bg-slate-900 rounded-xl text-white shadow-lg">
                    <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <span>Total Profit</span>
                        <span className="text-white text-xl font-black">${stats.profit.toFixed(2)}</span>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
                        <span className="text-xs font-bold text-emerald-600 uppercase">Margin</span>
                        <p className="text-2xl font-bold text-emerald-800">{stats.margin.toFixed(2)}%</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 text-center">
                        <span className="text-xs font-bold text-blue-600 uppercase">Markup</span>
                        <p className="text-2xl font-bold text-blue-800">{stats.markup.toFixed(2)}%</p>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default MarginCalculator;
