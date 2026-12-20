
import React, { useState, useMemo } from 'react';
import { FileText } from 'lucide-react';
import ToolCard from './ToolCard';

const DutyTaxCalculator: React.FC = () => {
    const [invoiceValue, setInvoiceValue] = useState<string>("5000");
    const [dutyRate, setDutyRate] = useState<string>("25"); // CD (Custom Duty) %
    const [taxRate, setTaxRate] = useState<string>("15"); // VAT %

    const totalCost = useMemo(() => {
        const val = parseFloat(invoiceValue);
        const d = parseFloat(dutyRate);
        const t = parseFloat(taxRate);

        if (isNaN(val) || isNaN(d) || isNaN(t)) return { duty: 0, tax: 0, total: 0 };

        const totalDuty = val * (d / 100);
        // Tax is usually applied on (Value + Duty)
        const assessableValue = val + totalDuty;
        const totalTax = assessableValue * (t / 100);
        const grandTotal = assessableValue + totalTax;

        return { duty: totalDuty, tax: totalTax, total: grandTotal };
    }, [invoiceValue, dutyRate, taxRate]);

    return (
        <ToolCard
            title="Duty & Tax Calc"
            icon={<FileText className="h-6 w-6" />}
            helpContent={
                <div className="text-sm text-slate-600 space-y-2">
                    <p>Estimates the landing cost by adding Customs Duty and VAT/Sales Tax to the invoice value.</p>
                    <p className="text-xs text-slate-400 font-italic">*Calculation: Tax is applied on (Invoice + Duty).</p>
                </div>
            }
        >
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">CIF/Invoice Value ($)</label>
                    <input type="number" value={invoiceValue} onChange={(e) => setInvoiceValue(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">Duty Rate (%)</label>
                        <input type="number" value={dutyRate} onChange={(e) => setDutyRate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">VAT/Tax Rate (%)</label>
                        <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none" />
                    </div>
                </div>

                <div className="mt-6 space-y-3">
                    <div className="flex justify-between text-sm py-2 border-b border-slate-100">
                        <span className="text-slate-500">Customs Duty:</span>
                        <span className="font-bold text-slate-700">${totalCost.duty.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm py-2 border-b border-slate-100">
                        <span className="text-slate-500">VAT / Sales Tax:</span>
                        <span className="font-bold text-slate-700">${totalCost.tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-900 rounded-xl text-white font-mono">
                        <span className="text-slate-400 text-xs uppercase font-bold tracking-widest">Total Landed Cost</span>
                        <span className="text-xl font-black">${totalCost.total.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default DutyTaxCalculator;
