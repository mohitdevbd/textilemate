
import React, { useState, useMemo } from 'react';
import { PlusSquare } from 'lucide-react';
import ToolCard from './ToolCard';

const ResultantCountCalculator: React.FC = () => {
  const [countA, setCountA] = useState<string>('30');
  const [countB, setCountB] = useState<string>('30');

  const resultantCount = useMemo(() => {
    const a = parseFloat(countA);
    const b = parseFloat(countB);

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
      return 0;
    }
    return (a * b) / (a + b);
  }, [countA, countB]);

  return (
    <ToolCard
      title="Resultant Count (2-Ply)"
      icon={<PlusSquare className="h-6 w-6" />}
      helpContent={
        <div className="space-y-4">
          <p>This tool calculates the resultant count for a 2-ply yarn, which is made by twisting two single yarns together. The calculation is based on the English Count (Ne) system.</p>
          <div className="space-y-2">
            <p className="font-bold text-blue-900">How to use:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              <li>Enter the Ne count for the first yarn (Yarn A).</li>
              <li>Enter the Ne count for the second yarn (Yarn B).</li>
              <li>The tool will display the final resultant count of the 2-ply yarn.</li>
            </ol>
          </div>
        </div>
      }
    >
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="tool-input-group">
            <label htmlFor="countA">Yarn A (Ne)</label>
            <input
              type="number"
              id="countA"
              value={countA}
              onChange={(e) => setCountA(e.target.value)}
              className="tool-input"
              placeholder="e.g., 30"
            />
          </div>
          <div className="tool-input-group">
            <label htmlFor="countB">Yarn B (Ne)</label>
            <input
              type="number"
              id="countB"
              value={countB}
              onChange={(e) => setCountB(e.target.value)}
              className="tool-input"
              placeholder="e.g., 30"
            />
          </div>
        </div>

        <div className="tool-result flex justify-between items-center hover:border-blue-200 transition-colors">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Result</span>
            <span className="text-sm font-medium text-slate-600">Resultant Count (Ne)</span>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">
              {resultantCount.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default ResultantCountCalculator;
