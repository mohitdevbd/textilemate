
import React, { useState, useMemo } from 'react';
import { ShieldCheck } from 'lucide-react';
import ToolCard from './ToolCard';

const AqlCalculator: React.FC = () => {
  const [lotSize, setLotSize] = useState<string>('5000');
  const [aqlLevel, setAqlLevel] = useState<string>('2.5');

  // Simple AQL Level II Table approximation
  const getSamplePlan = (size: number) => {
    if (size <= 8) return { code: 'A', table: 2 };
    if (size <= 15) return { code: 'B', table: 3 };
    if (size <= 25) return { code: 'C', table: 5 };
    if (size <= 50) return { code: 'D', table: 8 };
    if (size <= 90) return { code: 'E', table: 13 };
    if (size <= 150) return { code: 'F', table: 20 };
    if (size <= 280) return { code: 'G', table: 32 };
    if (size <= 500) return { code: 'H', table: 50 };
    if (size <= 1200) return { code: 'J', table: 80 };
    if (size <= 3200) return { code: 'K', table: 125 };
    if (size <= 10000) return { code: 'L', table: 200 };
    if (size <= 35000) return { code: 'M', table: 315 };
    if (size <= 150000) return { code: 'N', table: 500 };
    return { code: 'P', table: 800 };
  };

  const inspectionData = useMemo(() => {
    const size = parseInt(lotSize, 10);
    const aql = parseFloat(aqlLevel);
    if (isNaN(size) || isNaN(aql)) return null;

    const plan = getSamplePlan(size);
    // Rough calculation of max allowed defects for visualization (this varies by actual IS tables)
    // For 2.5 AQL, it's roughly 2.5% of sample size, but follows discrete steps
    const maxDefects = Math.floor(plan.table * (aql / 100));

    return {
      sampleSize: plan.table,
      codeLetter: plan.code,
      maxAllowed: Math.max(0, maxDefects)
    };
  }, [lotSize, aqlLevel]);

  return (
    <ToolCard
      title="AQL Inspector Tool"
      icon={<ShieldCheck className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>Determines the required sample size and maximum allowed defects for quality inspection based on ISO 2859-1 (Level II Normal Inspection).</p>
          <p className="font-semibold mt-2">Common AQL Levels:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>1.5: Stricter inspection</li>
            <li>2.5: Standard for most garments</li>
            <li>4.0: For lower value/major defect focus</li>
          </ul>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Total Lot Size (Units)</label>
            <input
              type="number"
              value={lotSize}
              onChange={(e) => setLotSize(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">AQL Level</label>
            <select
              value={aqlLevel}
              onChange={(e) => setAqlLevel(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            >
              <option value="1.0">1.0</option>
              <option value="1.5">1.5</option>
              <option value="2.5">2.5</option>
              <option value="4.0">4.0</option>
              <option value="6.5">6.5</option>
            </select>
          </div>
        </div>

        {inspectionData && (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 mt-6 grid grid-cols-3 gap-2 text-center">
            <div className="space-y-1 border-r border-emerald-100">
              <span className="text-[10px] uppercase font-bold text-emerald-600">Code Letter</span>
              <p className="text-xl font-bold text-emerald-800">{inspectionData.codeLetter}</p>
            </div>
            <div className="space-y-1 border-r border-emerald-100">
              <span className="text-[10px] uppercase font-bold text-emerald-600">Sample Size</span>
              <p className="text-xl font-bold text-emerald-800">{inspectionData.sampleSize}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-emerald-600">Max Defects</span>
              <p className="text-xl font-bold text-emerald-800">{inspectionData.maxAllowed}</p>
            </div>
          </div>
        )}
        <p className="text-[10px] text-slate-400 italic text-center mt-2">
          *Calculations are based on standard Level II Single Sampling plan approximation.
        </p>
      </div>
    </ToolCard>
  );
};

export default AqlCalculator;
