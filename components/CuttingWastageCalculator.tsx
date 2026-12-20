
import React, { useState, useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import ToolCard from './ToolCard';

const CuttingWastageCalculator: React.FC = () => {
  const [issued, setIssued] = useState<string>('1000');
  const [consumed, setConsumed] = useState<string>('920');

  const wastage = useMemo(() => {
    const fabIssued = parseFloat(issued);
    const fabConsumed = parseFloat(consumed);

    if (isNaN(fabIssued) || isNaN(fabConsumed) || fabIssued <= 0 || fabConsumed > fabIssued) {
      return 0;
    }
    return ((fabIssued - fabConsumed) / fabIssued) * 100;
  }, [issued, consumed]);

  return (
    <ToolCard
      title="Cutting Wastage"
      icon={<Trash2 className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the actual fabric wastage percentage in the cutting department. Monitoring this is key to controlling costs and improving efficiency.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the Total Fabric Issued to the cutting department in kilograms (Kg).</li>
            <li>Enter the Total Fabric Consumed, which is the weight of all the cut garment pieces, also in Kg.</li>
            <li>The tool will calculate the cutting wastage percentage.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="issued" className="block text-sm font-medium text-slate-600 mb-1">Fabric Issued (Kg)</label>
            <input
              type="number"
              id="issued"
              value={issued}
              onChange={(e) => setIssued(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 1000"
            />
          </div>
          <div>
            <label htmlFor="consumed" className="block text-sm font-medium text-slate-600 mb-1">Fabric Consumed (Kg)</label>
            <input
              type="number"
              id="consumed"
              value={consumed}
              onChange={(e) => setConsumed(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 920"
            />
          </div>
        </div>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-500 mb-1">Total Wastage</p>
          <p className="text-3xl font-bold text-red-600">
            {wastage.toFixed(2)}%
          </p>
        </div>
      </div>
    </ToolCard>
  );
};

export default CuttingWastageCalculator;
