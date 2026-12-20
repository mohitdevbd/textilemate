
import React, { useState, useMemo } from 'react';
import { ShoppingCart } from 'lucide-react';
import ToolCard from './ToolCard';

const OrderValueCalculator: React.FC = () => {
  const [fobPrice, setFobPrice] = useState<string>('6.50');
  const [orderQty, setOrderQty] = useState<string>('10000');

  const totalValue = useMemo(() => {
    const fob = parseFloat(fobPrice);
    const qty = parseInt(orderQty, 10);
    if (isNaN(fob) || isNaN(qty) || fob <= 0 || qty <= 0) {
      return 0;
    }
    return fob * qty;
  }, [fobPrice, orderQty]);

  return (
    <ToolCard
      title="Order Value Calculator"
      icon={<ShoppingCart className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the total financial value of a purchase order based on the Free On Board (FOB) price per unit and the total order quantity.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the FOB Price per garment in USD.</li>
            <li>Enter the total Order Quantity in pieces.</li>
            <li>The tool will display the total value of the order.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="fobPrice" className="block text-sm font-medium text-slate-600 mb-1">FOB Price ($)</label>
            <input
              type="number"
              id="fobPrice"
              value={fobPrice}
              onChange={(e) => setFobPrice(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 6.50"
            />
          </div>
          <div>
            <label htmlFor="orderQty" className="block text-sm font-medium text-slate-600 mb-1">Quantity (pcs)</label>
            <input
              type="number"
              id="orderQty"
              value={orderQty}
              onChange={(e) => setOrderQty(e.target.value)}
              className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., 10000"
            />
          </div>
        </div>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-500 mb-1">Total Order Value</p>
          <p className="text-3xl font-bold text-teal-600">
            ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>
    </ToolCard>
  );
};

export default OrderValueCalculator;
