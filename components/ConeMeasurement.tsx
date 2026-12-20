
import React, { useState, useMemo } from 'react';
import { Cylinder } from 'lucide-react';
import ToolCard from './ToolCard';

const ConeMeasurement: React.FC = () => {
  const [grossWeightKg, setGrossWeightKg] = useState<string>('2.05');
  const [tareWeightG, setTareWeightG] = useState<string>('50');
  const [yarnCount, setYarnCount] = useState<string>('30');

  const { netWeightKg, totalLengthMeters } = useMemo(() => {
    const grossKg = parseFloat(grossWeightKg);
    const tareG = parseFloat(tareWeightG);
    const yc = parseFloat(yarnCount);

    if (isNaN(grossKg) || isNaN(tareG) || isNaN(yc) || yc <= 0 || grossKg <= 0) {
      return { netWeightKg: 0, totalLengthMeters: 0 };
    }

    const grossG = grossKg * 1000;
    const netWeightG = grossG - tareG;

    if (netWeightG <= 0) {
      return { netWeightKg: 0, totalLengthMeters: 0 };
    }

    const lengthMeters = netWeightG * yc * 1.693;
    const netKg = netWeightG / 1000;

    return { netWeightKg: netKg, totalLengthMeters: lengthMeters };
  }, [grossWeightKg, tareWeightG, yarnCount]);

  return (
    <ToolCard
      title="Factory Cone Measurement"
      icon={<Cylinder className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool determines the net weight of yarn and its total length on a cone, which is essential for inventory and production planning.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the Gross Weight of the cone in kilograms (kg). This is the total weight including the yarn and the cone itself.</li>
            <li>Enter the Tare Weight in grams (g). This is the weight of the empty cone.</li>
            <li>Enter the Yarn Count in the English system (Ne).</li>
            <li>The tool will calculate the net yarn weight and its total length in meters.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-3">
        <div>
          <label htmlFor="grossWeight" className="block text-sm font-medium text-slate-600 mb-1">Gross Weight (kg)</label>
          <input type="number" id="grossWeight" value={grossWeightKg} onChange={(e) => setGrossWeightKg(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 2.05" />
        </div>
        <div>
          <label htmlFor="tareWeight" className="block text-sm font-medium text-slate-600 mb-1">Tare Weight (grams)</label>
          <input type="number" id="tareWeight" value={tareWeightG} onChange={(e) => setTareWeightG(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 50" />
        </div>
        <div>
          <label htmlFor="coneYarnCount" className="block text-sm font-medium text-slate-600 mb-1">Yarn Count (Ne)</label>
          <input type="number" id="coneYarnCount" value={yarnCount} onChange={(e) => setYarnCount(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 30" />
        </div>
        <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Net Weight (kg)</span>
                <span className="text-md font-semibold text-teal-700">{netWeightKg.toFixed(3)}</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Total Length (m)</span>
                <span className="text-md font-semibold text-teal-700">{totalLengthMeters.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
            </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default ConeMeasurement;
