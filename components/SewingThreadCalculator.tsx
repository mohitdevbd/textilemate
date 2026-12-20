
import React, { useState, useMemo } from 'react';
import { Layers } from 'lucide-react';
import ToolCard from './ToolCard';

const SewingThreadCalculator: React.FC = () => {
  const [seamLength, setSeamLength] = useState<string>('12'); // inches
  const [threadRatio, setThreadRatio] = useState<string>('4.5'); // average ratio for lockstitch is ~2.5-3, overlock is ~15-20
  const [efficiency, setEfficiency] = useState<string>('15'); // wastage percentage

  const threadNeeded = useMemo(() => {
    const length = parseFloat(seamLength);
    const ratio = parseFloat(threadRatio);
    const waste = parseFloat(efficiency);

    if (isNaN(length) || isNaN(ratio) || isNaN(waste)) return 0;

    // Direct formula: (Length * Ratio) + Wastage
    const net = length * ratio;
    return net + (net * (waste / 100));
  }, [seamLength, threadRatio, efficiency]);

  return (
    <ToolCard
      title="Sewing Thread Calculator"
      icon={<Layers className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>Calculates the total sewing thread required for a specific seam length based on the thread consumption ratio of the stitch type.</p>
          <p className="font-semibold mt-2">Example Ratios:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Lockstitch (301): 2.5 - 3.0</li>
            <li>Chainstitch (401): 4.5 - 5.5</li>
            <li>Overlock (504): 12.0 - 16.0</li>
            <li>Flatlock (602): 20.0 - 25.0</li>
          </ul>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Seam Length (Inches)</label>
            <input
              type="number"
              value={seamLength}
              onChange={(e) => setSeamLength(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Thread Consumption Ratio</label>
            <input
              type="number"
              step="0.1"
              value={threadRatio}
              onChange={(e) => setThreadRatio(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Wastage Allowance (%)</label>
            <input
              type="number"
              value={efficiency}
              onChange={(e) => setEfficiency(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 mt-6">
          <div className="flex justify-between items-center">
            <span className="text-blue-700 font-medium">Estimated Thread Needed:</span>
            <span className="text-2xl font-bold text-blue-800">{threadNeeded.toFixed(2)} inches</span>
          </div>
          <div className="flex justify-between items-center mt-2 text-xs text-blue-600">
            <span>In Meters:</span>
            <span>{(threadNeeded * 0.0254).toFixed(3)} m</span>
          </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default SewingThreadCalculator;
