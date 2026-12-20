
import React, { useState, useMemo } from 'react';
import { BarChart3 } from 'lucide-react';
import ToolCard from './ToolCard';

const ProductionCapacityCalculator: React.FC = () => {
  const [operators, setOperators] = useState<string>('100');
  const [hours, setHours] = useState<string>('8');
  const [efficiency, setEfficiency] = useState<string>('80');
  const [sam, setSam] = useState<string>('15');

  const dailyProduction = useMemo(() => {
    const op = parseInt(operators, 10);
    const hr = parseFloat(hours);
    const eff = parseFloat(efficiency);
    const s = parseFloat(sam);

    if (isNaN(op) || isNaN(hr) || isNaN(eff) || isNaN(s) || op <= 0 || hr <= 0 || eff <= 0 || s <= 0) {
      return 0;
    }

    // Capacity = (No. of operators * Working hours * 60 * Efficiency %) / SAM of the garment
    return (op * hr * 60 * (eff / 100)) / s;
  }, [operators, hours, efficiency, sam]);

  return (
    <ToolCard
      title="Production Capacity"
      icon={<BarChart3 className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the estimated daily production capacity of a sewing line in number of garments (pieces). It&apos;s a key metric for production planning and order forecasting.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the total number of Operators on the line.</li>
            <li>Enter the daily Working Hours per operator.</li>
            <li>Enter the line&apos;s overall Efficiency percentage.</li>
            <li>Enter the SAM (Standard Allowed Minute) for the garment being produced.</li>
            <li>The tool will calculate the total daily production capacity.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label htmlFor="operators" className="block text-sm font-medium text-slate-600 mb-1">Operators</label>
                <input type="number" id="operators" value={operators} onChange={(e) => setOperators(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 100" />
            </div>
            <div>
                <label htmlFor="hours" className="block text-sm font-medium text-slate-600 mb-1">Hours/Day</label>
                <input type="number" id="hours" value={hours} onChange={(e) => setHours(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 8" />
            </div>
             <div>
                <label htmlFor="efficiency" className="block text-sm font-medium text-slate-600 mb-1">Efficiency (%)</label>
                <input type="number" id="efficiency" value={efficiency} onChange={(e) => setEfficiency(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 80" />
            </div>
            <div>
                <label htmlFor="sam" className="block text-sm font-medium text-slate-600 mb-1">SAM (min)</label>
                <input type="number" id="sam" value={sam} onChange={(e) => setSam(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 15" />
            </div>
        </div>
        <div className="text-center pt-2">
            <p className="text-sm text-slate-500 mb-1">Daily Production (pcs)</p>
            <p className="text-3xl font-bold text-teal-600">{dailyProduction.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
      </div>
    </ToolCard>
  );
};

export default ProductionCapacityCalculator;
