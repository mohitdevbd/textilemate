
import React, { useState, useMemo } from 'react';
import { Package } from 'lucide-react';
import ToolCard from './ToolCard';

const CbmCalculator: React.FC = () => {
  const [length, setLength] = useState<string>('60');
  const [width, setWidth] = useState<string>('40');
  const [height, setHeight] = useState<string>('30');
  const [cartons, setCartons] = useState<string>('100');

  const totalCbm = useMemo(() => {
    const l = parseFloat(length);
    const w = parseFloat(width);
    const h = parseFloat(height);
    const c = parseInt(cartons, 10);

    if (isNaN(l) || isNaN(w) || isNaN(h) || isNaN(c) || l<=0 || w<=0 || h<=0 || c<=0) {
      return 0;
    }

    return ((l * w * h) / 1000000) * c;
  }, [length, width, height, cartons]);

  return (
    <ToolCard
      title="CBM Calculator"
      icon={<Package className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the total Cubic Meter (CBM) volume for a shipment, which is crucial for logistics, freight cost calculation, and container stuffing plans.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the dimensions (Length, Width, Height) of a single carton in centimeters (cm).</li>
            <li>Enter the total number of cartons in the shipment.</li>
            <li>The tool will compute the total CBM for all cartons.</li>
          </ol>
          <p className="font-semibold mt-2">Formula:</p>
          <p className="font-mono bg-slate-200 px-1 rounded text-xs">Total CBM = ((L * W * H) / 1,000,000) * Number of Cartons</p>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label htmlFor="length" className="block text-sm font-medium text-slate-600 mb-1">Length (cm)</label>
                <input type="number" id="length" value={length} onChange={(e) => setLength(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="L" />
            </div>
            <div>
                <label htmlFor="width" className="block text-sm font-medium text-slate-600 mb-1">Width (cm)</label>
                <input type="number" id="width" value={width} onChange={(e) => setWidth(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="W" />
            </div>
            <div>
                <label htmlFor="height" className="block text-sm font-medium text-slate-600 mb-1">Height (cm)</label>
                <input type="number" id="height" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="H" />
            </div>
            <div>
                <label htmlFor="cartons" className="block text-sm font-medium text-slate-600 mb-1">Cartons</label>
                <input type="number" id="cartons" value={cartons} onChange={(e) => setCartons(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="Total" />
            </div>
        </div>
        <div className="text-center pt-2">
            <p className="text-sm text-slate-500 mb-1">Total CBM (m³)</p>
            <p className="text-3xl font-bold text-teal-600">{totalCbm.toFixed(3)}</p>
        </div>
      </div>
    </ToolCard>
  );
};

export default CbmCalculator;
