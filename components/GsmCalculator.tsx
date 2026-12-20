
import React, { useState, useMemo } from 'react';
import { Weight } from 'lucide-react';
import ToolCard from './ToolCard';

const GsmCalculator: React.FC = () => {
  const [stitchLength, setStitchLength] = useState<string>('2.8');
  const [wpi, setWpi] = useState<string>('40');
  const [cpi, setCpi] = useState<string>('42');
  const [yarnCount, setYarnCount] = useState<string>('30');

  const gsm = useMemo(() => {
    const sl = parseFloat(stitchLength);
    const w = parseFloat(wpi);
    const c = parseFloat(cpi);
    const yc = parseFloat(yarnCount);

    if (isNaN(sl) || isNaN(w) || isNaN(c) || isNaN(yc) || yc === 0) {
      return 0;
    }

    return (sl * w * c) / (yc * 18.35);
  }, [stitchLength, wpi, cpi, yarnCount]);

  return (
    <ToolCard
      title="GSM Calculator (Knit)"
      icon={<Weight className="h-6 w-6" />}
      helpContent={
        <div className="space-y-4">
          <p>This tool estimates the Grams per Square Meter (GSM) of a knit fabric based on its construction parameters. GSM is a key indicator of a fabric&apos;s weight and quality.</p>
          <div className="space-y-2">
            <p className="font-bold text-blue-900">How to use:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              <li>Enter the Stitch Length in millimeters (mm).</li>
              <li>Enter the Yarn Count in the English system (Ne).</li>
              <li>Enter the WPI (Wales Per Inch).</li>
              <li>Enter the CPI (Courses Per Inch).</li>
            </ol>
          </div>
        </div>
      }
    >
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="tool-input-group">
            <label htmlFor="stitchLength">Stitch Len. (mm)</label>
            <input
              type="number"
              id="stitchLength"
              value={stitchLength}
              onChange={(e) => setStitchLength(e.target.value)}
              className="tool-input"
              placeholder="e.g., 2.8"
            />
          </div>
          <div className="tool-input-group">
            <label htmlFor="yarnCount">Yarn Count (Ne)</label>
            <input
              type="number"
              id="yarnCount"
              value={yarnCount}
              onChange={(e) => setYarnCount(e.target.value)}
              className="tool-input"
              placeholder="e.g., 30"
            />
          </div>
          <div className="tool-input-group">
            <label htmlFor="wpi">WPI</label>
            <input
              type="number"
              id="wpi"
              value={wpi}
              onChange={(e) => setWpi(e.target.value)}
              className="tool-input"
              placeholder="e.g., 40"
            />
          </div>
          <div className="tool-input-group">
            <label htmlFor="cpi">CPI</label>
            <input
              type="number"
              id="cpi"
              value={cpi}
              onChange={(e) => setCpi(e.target.value)}
              className="tool-input"
              placeholder="e.g., 42"
            />
          </div>
        </div>

        <div className="tool-result flex justify-between items-center hover:border-blue-200 transition-colors">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Result</span>
            <span className="text-sm font-medium text-slate-600">Calculated GSM</span>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">
              {gsm.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default GsmCalculator;
