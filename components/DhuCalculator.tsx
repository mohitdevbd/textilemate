
import React, { useState, useMemo } from 'react';
import { AlertCircle } from 'lucide-react';
import ToolCard from './ToolCard';

const DhuCalculator: React.FC = () => {
  const [defects, setDefects] = useState<string>('50');
  const [inspected, setInspected] = useState<string>('800');

  const dhu = useMemo(() => {
    const totalDefects = parseInt(defects, 10);
    const totalInspected = parseInt(inspected, 10);

    if (isNaN(totalDefects) || isNaN(totalInspected) || totalInspected <= 0) {
      return 0;
    }
    return (totalDefects / totalInspected) * 100;
  }, [defects, inspected]);

  return (
    <ToolCard
      title="DHU% Calculator"
      icon={<AlertCircle className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the Defects per Hundred Units (DHU) percentage, a standard metric used in garment quality control to measure the defect rate in a production lot.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the Total Defects found during the inspection of a sample size.</li>
            <li>Enter the number of Pieces Inspected in that sample.</li>
            <li>The tool will calculate the DHU percentage. A lower DHU indicates higher quality.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="defects" className="block text-sm font-medium text-slate-600 mb-1">Total Defects</label>
            <input
              type="number"
              id="defects"
              value={defects}
              onChange={(e) => setDefects(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 50"
            />
          </div>
          <div>
            <label htmlFor="inspected" className="block text-sm font-medium text-slate-600 mb-1">Pieces Inspected</label>
            <input
              type="number"
              id="inspected"
              value={inspected}
              onChange={(e) => setInspected(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 800"
            />
          </div>
        </div>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-500 mb-1">Defects per Hundred Units</p>
          <p className="text-3xl font-bold text-red-600">
            {dhu.toFixed(2)}%
          </p>
        </div>
      </div>
    </ToolCard>
  );
};

export default DhuCalculator;
