
import React, { useState, useMemo } from 'react';
import { DollarSign } from 'lucide-react';
import ToolCard from './ToolCard';

const FabricCostingCalculator: React.FC = () => {
  const [gsm, setGsm] = useState<string>('180');
  const [width, setWidth] = useState<string>('68');
  const [yarnPrice, setYarnPrice] = useState<string>('4.50');
  const [processLoss, setProcessLoss] = useState<string>('10');

  const { costPerMeter, costPerYard } = useMemo(() => {
    const gsmVal = parseFloat(gsm);
    const widthInch = parseFloat(width);
    const priceKg = parseFloat(yarnPrice);
    const lossPercent = parseFloat(processLoss);

    if (isNaN(gsmVal) || isNaN(widthInch) || isNaN(priceKg) || isNaN(lossPercent) || gsmVal <= 0 || widthInch <= 0 || priceKg <= 0) {
      return { costPerMeter: 0, costPerYard: 0 };
    }

    // 1. Convert width to meters
    const widthMeter = widthInch * 0.0254;

    // 2. Calculate weight of 1 linear meter of fabric in kg
    const fabricWeightPerMeterKg = (gsmVal * widthMeter) / 1000;

    // 3. Account for process loss to find raw material weight
    const rawMaterialWeightKg = fabricWeightPerMeterKg / (1 - (lossPercent / 100));

    // 4. Calculate cost per meter
    const cpm = rawMaterialWeightKg * priceKg;

    // 5. Calculate cost per yard
    const cpy = cpm * 0.9144;

    return { costPerMeter: cpm, costPerYard: cpy };
  }, [gsm, width, yarnPrice, processLoss]);

  return (
    <ToolCard
      title="Fabric Costing Calculator"
      icon={<DollarSign className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the cost of fabric per meter and per yard based on its specifications and the raw material price. This is a fundamental calculation for garment costing.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the fabric&apos;s GSM (Grams per Square Meter).</li>
            <li>Enter the finished fabric Width in inches.</li>
            <li>Enter the Yarn Price per kilogram (kg) in USD.</li>
            <li>Enter the expected Process Loss percentage (e.g., for knitting, dyeing, finishing).</li>
            <li>The tool will show the calculated cost per meter and per yard.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label htmlFor="gsm" className="block text-sm font-medium text-slate-600 mb-1">GSM</label>
                <input type="number" id="gsm" value={gsm} onChange={(e) => setGsm(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 180" />
            </div>
            <div>
                <label htmlFor="fabricWidth" className="block text-sm font-medium text-slate-600 mb-1">Width (inch)</label>
                <input type="number" id="fabricWidth" value={width} onChange={(e) => setWidth(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 68" />
            </div>
             <div>
                <label htmlFor="yarnPrice" className="block text-sm font-medium text-slate-600 mb-1">Yarn Price/Kg ($)</label>
                <input type="number" id="yarnPrice" value={yarnPrice} onChange={(e) => setYarnPrice(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 4.50" />
            </div>
            <div>
                <label htmlFor="processLoss" className="block text-sm font-medium text-slate-600 mb-1">Process Loss (%)</label>
                <input type="number" id="processLoss" value={processLoss} onChange={(e) => setProcessLoss(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 10" />
            </div>
        </div>
        <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Cost per Meter ($)</span>
                <span className="text-md font-semibold text-teal-700">${costPerMeter.toFixed(3)}</span>
            </div>
             <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Cost per Yard ($)</span>
                <span className="text-md font-semibold text-teal-700">${costPerYard.toFixed(3)}</span>
            </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default FabricCostingCalculator;
