
import React, { useState, useMemo } from 'react';
import { Scissors } from 'lucide-react';
import ToolCard from './ToolCard';

const FabricConsumptionCalculator: React.FC = () => {
  const [length, setLength] = useState<string>('72');
  const [chest, setChest] = useState<string>('54');
  const [sleeve, setSleeve] = useState<string>('24');
  const [gsm, setGsm] = useState<string>('180');
  const [wastage, setWastage] = useState<string>('8');

  const consumptionKgPerDoz = useMemo(() => {
    const l = parseFloat(length);
    const c = parseFloat(chest);
    const sl = parseFloat(sleeve);
    const g = parseFloat(gsm);
    const w = parseFloat(wastage);

    if (isNaN(l) || isNaN(c) || isNaN(sl) || isNaN(g) || isNaN(w) || l <= 0 || c <= 0 || sl <= 0 || g <= 0) {
      return 0;
    }

    // A common formula for knit top consumption
    // Formula: [ { (Body Length + Sleeve Length + Allowance) x (1/2 Chest + Allowance) x 2 } / 10000 ] x GSM / 1000 x 12 x (1 + Wastage%)
    const lengthWithAllowance = l + sl + 5; // length + sleeve + 5cm allowance
    const widthWithAllowance = c + 4; // chest circumference + 4cm allowance
    
    const areaSqCm = lengthWithAllowance * widthWithAllowance;
    const areaSqM = areaSqCm / 10000;
    const weightPerGarmentGram = areaSqM * g;
    const weightPerDozKg = (weightPerGarmentGram * 12) / 1000;
    const finalConsumption = weightPerDozKg * (1 + w / 100);

    return finalConsumption;
  }, [length, chest, sleeve, gsm, wastage]);

  return (
    <ToolCard
      title="Fabric Consumption (Knit)"
      icon={<Scissors className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool estimates the fabric required in Kilograms per Dozen (Kg/Doz) for producing knit garments like T-shirts or Polo shirts. It&apos;s a vital calculation for fabric booking and costing.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the garment&apos;s Body Length and Sleeve Length in centimeters (cm).</li>
            <li>Enter the full Chest circumference in cm.</li>
            <li>Enter the fabric&apos;s GSM (Grams per Square Meter).</li>
            <li>Enter the anticipated cutting and production Wastage percentage.</li>
            <li>The tool will estimate the total fabric consumption.</li>
          </ol>
          <p className="font-semibold mt-2">Note:</p>
          <p>The formula includes standard allowances. Actual consumption can vary with garment style, marker efficiency, and fabric width.</p>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Lngth+Slv (cm)</label>
                <div className="flex">
                    <input type="number" value={length} onChange={(e) => setLength(e.target.value)} className="w-full p-2 border-r-0 rounded-l-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 z-10" placeholder="L"/>
                    <input type="number" value={sleeve} onChange={(e) => setSleeve(e.target.value)} className="w-full p-2 rounded-r-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 z-10" placeholder="SL"/>
                </div>
            </div>
             <div>
                <label htmlFor="chest" className="block text-sm font-medium text-slate-600 mb-1">Chest (cm)</label>
                <input type="number" id="chest" value={chest} onChange={(e) => setChest(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 54" />
            </div>
            <div>
                <label htmlFor="consump-gsm" className="block text-sm font-medium text-slate-600 mb-1">GSM</label>
                <input type="number" id="consump-gsm" value={gsm} onChange={(e) => setGsm(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 180" />
            </div>
            <div>
                <label htmlFor="wastage" className="block text-sm font-medium text-slate-600 mb-1">Wastage (%)</label>
                <input type="number" id="wastage" value={wastage} onChange={(e) => setWastage(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 8" />
            </div>
        </div>
        <div className="text-center pt-2">
            <p className="text-sm text-slate-500 mb-1">Consumption (Kg/Dozen)</p>
            <p className="text-3xl font-bold text-teal-600">{consumptionKgPerDoz.toFixed(3)}</p>
        </div>
      </div>
    </ToolCard>
  );
};

export default FabricConsumptionCalculator;
