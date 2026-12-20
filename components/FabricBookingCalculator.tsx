
import React, { useState, useMemo } from 'react';
import { BookOpen } from 'lucide-react';
import ToolCard from './ToolCard';

const FabricBookingCalculator: React.FC = () => {
  const [consumption, setConsumption] = useState<string>('2.5');
  const [orderQty, setOrderQty] = useState<string>('10000');

  const totalFabric = useMemo(() => {
    const cons = parseFloat(consumption);
    const qty = parseInt(orderQty, 10);
    if (isNaN(cons) || isNaN(qty) || cons <= 0 || qty <= 0) {
      return 0;
    }
    return cons * (qty / 12);
  }, [consumption, orderQty]);

  return (
    <ToolCard
      title="Fabric Booking Calculator"
      icon={<BookOpen className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the total quantity of fabric (in kilograms) that needs to be booked or ordered to fulfill a specific production order.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the per-garment Fabric Consumption in Kilograms per Dozen (Kg/Doz). You can calculate this using the Fabric Consumption tool.</li>
            <li>Enter the total Order Quantity in pieces.</li>
            <li>The tool will show the total kilograms of fabric required for the entire order.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="consumption" className="block text-sm font-medium text-slate-600 mb-1">Consump. (Kg/Doz)</label>
            <input
              type="number"
              id="consumption"
              value={consumption}
              onChange={(e) => setConsumption(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 2.5"
            />
          </div>
          <div>
            <label htmlFor="bookingOrderQty" className="block text-sm font-medium text-slate-600 mb-1">Quantity (pcs)</label>
            <input
              type="number"
              id="bookingOrderQty"
              value={orderQty}
              onChange={(e) => setOrderQty(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 10000"
            />
          </div>
        </div>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-500 mb-1">Total Fabric to Book</p>
          <p className="text-3xl font-bold text-teal-600">
            {totalFabric.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Kg
          </p>
        </div>
      </div>
    </ToolCard>
  );
};

export default FabricBookingCalculator;
