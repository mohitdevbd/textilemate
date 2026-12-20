
import React, { useState, useMemo } from 'react';
import { Coins } from 'lucide-react';
import ToolCard from './ToolCard';

const PriceConverter: React.FC = () => {
  const [pricePerLb, setPricePerLb] = useState<string>('2.50');
  const [exchangeRate, setExchangeRate] = useState<string>('117.50');

  const { pricePerKgUsd, pricePerKgBdt } = useMemo(() => {
    const lbPrice = parseFloat(pricePerLb);
    const exRate = parseFloat(exchangeRate);

    if (isNaN(lbPrice) || isNaN(exRate) || lbPrice <= 0 || exRate <= 0) {
      return { pricePerKgUsd: 0, pricePerKgBdt: 0 };
    }

    const kgPriceUsd = lbPrice * 2.2046;
    const kgPriceBdt = kgPriceUsd * exRate;

    return { pricePerKgUsd: kgPriceUsd, pricePerKgBdt: kgPriceBdt };
  }, [pricePerLb, exchangeRate]);

  return (
    <ToolCard
      title="Price Converter"
      icon={<Coins className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool converts material prices from US Dollars per Pound (USD/Lb) to both USD per Kilogram (USD/Kg) and Bangladeshi Taka per Kilogram (BDT/Kg).</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the price per pound (Lb) in USD.</li>
            <li>Enter the current USD to BDT exchange rate.</li>
            <li>The tool will display the price per kilogram in both USD and BDT.</li>
          </ol>
          <p className="font-semibold mt-2">Conversion Factors:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>1 kg = 2.20462 pounds</li>
          </ul>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="pricePerLb" className="block text-sm font-medium text-slate-600 mb-1">Price/Lb ($)</label>
            <input
              type="number"
              id="pricePerLb"
              value={pricePerLb}
              onChange={(e) => setPricePerLb(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 2.50"
            />
          </div>
          <div>
            <label htmlFor="exchangeRate" className="block text-sm font-medium text-slate-600 mb-1">Rate (BDT/$)</label>
            <input
              type="number"
              id="exchangeRate"
              value={exchangeRate}
              onChange={(e) => setExchangeRate(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 117.50"
            />
          </div>
        </div>
        <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Price/Kg ($)</span>
                <span className="text-md font-semibold text-teal-700">${pricePerKgUsd.toFixed(3)}</span>
            </div>
             <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Price/Kg (BDT)</span>
                <span className="text-md font-semibold text-teal-700">৳{pricePerKgBdt.toFixed(2)}</span>
            </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default PriceConverter;
