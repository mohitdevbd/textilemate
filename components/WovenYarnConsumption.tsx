import React, { useState, useMemo } from 'react';
import { Layers, ArrowRight } from 'lucide-react';
import ToolCard from './ToolCard';

const WovenYarnConsumption: React.FC = () => {
  const [epi, setEpi] = useState<string>("110");
  const [ppi, setPpi] = useState<string>("70");
  const [warpCount, setWarpCount] = useState<string>("40");
  const [weftCount, setWeftCount] = useState<string>("40");
  const [warpCrimp, setWarpCrimp] = useState<string>("7"); // %
  const [weftCrimp, setWeftCrimp] = useState<string>("5"); // %
  const [waste, setWaste] = useState<string>("5"); // %
  
  const [orderQtyYds, setOrderQtyYds] = useState<string>("5000"); // Yards
  const [fabricWidthInches, setFabricWidthInches] = useState<string>("58"); // Inches

  const results = useMemo(() => {
    const eVal = parseFloat(epi);
    const pVal = parseFloat(ppi);
    const warpNe = parseFloat(warpCount);
    const weftNe = parseFloat(weftCount);
    const wCrimp = parseFloat(warpCrimp);
    const yCrimp = parseFloat(weftCrimp);
    const wastePct = parseFloat(waste);
    const qtyYds = parseFloat(orderQtyYds);
    const widthInches = parseFloat(fabricWidthInches);

    if ([eVal, pVal, warpNe, weftNe].some(v => isNaN(v) || v <= 0)) {
      return null;
    }

    const wc = isNaN(wCrimp) || wCrimp < 0 ? 0 : wCrimp / 100;
    const yc = isNaN(yCrimp) || yCrimp < 0 ? 0 : yCrimp / 100;
    const wst = isNaN(wastePct) || wastePct < 0 ? 0 : wastePct / 100;

    // Standard formula for Warp Weight in g/m²:
    // (EPI / Warp Count Ne) * 24.371 * (1 + Warp Crimp)
    const warpWeightGsm = (eVal / warpNe) * 24.371 * (1 + wc);

    // Standard formula for Weft Weight in g/m²:
    // (PPI / Weft Count Ne) * 24.371 * (1 + Weft Crimp)
    const weftWeightGsm = (pVal / weftNe) * 24.371 * (1 + yc);

    const calculatedGsm = warpWeightGsm + weftWeightGsm;

    // Weight per Linear Yard (in grams) = GSM * Width (meters) * 0.9144
    const widthMeters = !isNaN(widthInches) && widthInches > 0 ? widthInches * 0.0254 : 0;
    const weightPerLinearYardG = calculatedGsm * widthMeters * 0.9144;
    const weightPerLinearYardLbs = weightPerLinearYardG / 453.59237;

    // Total Yarn Required for Order
    let totalWarpLbs = 0;
    let totalWeftLbs = 0;
    let totalYarnLbs = 0;

    if (qtyYds > 0 && widthMeters > 0) {
      // Warp Yarn Weight = (Total Warp Ends * Fabric Length (yds) * 1.0936 (to meters) * (1 + Warp Crimp) * (1 + waste)) / (Count Ne * 840)
      // Standard textile engineering formula:
      // Warp Weight (lbs) = (Total Ends * Length in Yards * (1 + Warp Crimp)) / (Ne * 840)
      const totalEnds = eVal * widthInches;
      const baseWarpLbs = (totalEnds * qtyYds * (1 + wc)) / (warpNe * 840);
      totalWarpLbs = baseWarpLbs * (1 + wst);

      // Weft Yarn Weight = (PPI * Width in Inches * Length in Yards * (1 + Weft Crimp) * (1 + waste)) / (Count Ne * 840)
      const baseWeftLbs = (pVal * widthInches * qtyYds * (1 + yc)) / (weftNe * 840);
      totalWeftLbs = baseWeftLbs * (1 + wst);

      totalYarnLbs = totalWarpLbs + totalWeftLbs;
    }

    const totalWarpKg = totalWarpLbs * 0.45359237;
    const totalWeftKg = totalWeftLbs * 0.45359237;
    const totalYarnKg = totalYarnLbs * 0.45359237;

    return {
      warpWeightGsm,
      weftWeightGsm,
      calculatedGsm,
      weightPerLinearYardG,
      weightPerLinearYardLbs,
      totalWarpLbs,
      totalWeftLbs,
      totalYarnLbs,
      totalWarpKg,
      totalWeftKg,
      totalYarnKg
    };
  }, [epi, ppi, warpCount, weftCount, warpCrimp, weftCrimp, waste, orderQtyYds, fabricWidthInches]);

  return (
    <ToolCard
      title="Woven Fabric Consumption"
      icon={<Layers className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-3">
          <p className="font-semibold">Woven Yarn Calculation Formulas:</p>
          <div className="space-y-1 text-xs">
            <p><strong>1. Warp Weight (g/m²):</strong> (EPI &divide; Warp Ne) &times; 24.371 &times; (1 + Warp Crimp%)</p>
            <p><strong>2. Weft Weight (g/m²):</strong> (PPI &divide; Weft Ne) &times; 24.371 &times; (1 + Weft Crimp%)</p>
            <p><strong>3. Fabric Weight (GSM):</strong> Warp Weight + Weft Weight</p>
            <p><strong>4. Total Warp Yarn (lbs):</strong> (Total Ends &times; Length in Yards &times; (1 + Warp Crimp%)) &divide; (Warp Ne &times; 840) &times; (1 + Waste%)</p>
            <p><strong>5. Total Weft Yarn (lbs):</strong> (PPI &times; Width in Inches &times; Length in Yards &times; (1 + Weft Crimp%)) &divide; (Weft Ne &times; 840) &times; (1 + Waste%)</p>
          </div>
          <p className="text-xs text-slate-500">
            * This tool is essential for woven fabric manufacturers, textile technologists, and garment exporters to determine the exact blend weight, yarn requirement, and fabric costing structure.
          </p>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Input Parameters Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Warp Inputs */}
          <div className="space-y-3 p-3.5 bg-slate-50/50 rounded-xl border border-slate-100">
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">Warp Parameters</span>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 block uppercase">Ends Per Inch (EPI)</label>
              <input
                type="number"
                value={epi}
                onChange={(e) => setEpi(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500 text-right"
                placeholder="110"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 block uppercase">Warp Yarn Count (Ne)</label>
              <input
                type="number"
                value={warpCount}
                onChange={(e) => setWarpCount(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500 text-right"
                placeholder="40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 block uppercase">Warp Crimp (%)</label>
              <input
                type="number"
                value={warpCrimp}
                onChange={(e) => setWarpCrimp(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500 text-right"
                placeholder="7"
              />
            </div>
          </div>

          {/* Weft Inputs */}
          <div className="space-y-3 p-3.5 bg-slate-50/50 rounded-xl border border-slate-100">
            <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider block">Weft Parameters</span>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 block uppercase">Picks Per Inch (PPI)</label>
              <input
                type="number"
                value={ppi}
                onChange={(e) => setPpi(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-indigo-500 text-right"
                placeholder="70"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 block uppercase">Weft Yarn Count (Ne)</label>
              <input
                type="number"
                value={weftCount}
                onChange={(e) => setWeftCount(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-indigo-500 text-right"
                placeholder="40"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 block uppercase">Weft Crimp (%)</label>
              <input
                type="number"
                value={weftCrimp}
                onChange={(e) => setWeftCrimp(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-indigo-500 text-right"
                placeholder="5"
              />
            </div>
          </div>
        </div>

        {/* Waste % & General Fabric Order Quantities */}
        <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 block uppercase">Yarn Waste (%)</label>
            <input
              type="number"
              value={waste}
              onChange={(e) => setWaste(e.target.value)}
              className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-teal-500"
              placeholder="5"
            />
          </div>
          <div className="space-y-1 col-span-2">
            <label className="text-[10px] font-bold text-slate-500 block uppercase">Finished Width (Inches)</label>
            <input
              type="number"
              value={fabricWidthInches}
              onChange={(e) => setFabricWidthInches(e.target.value)}
              className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-teal-500"
              placeholder="58"
            />
          </div>
          <div className="space-y-1 col-span-3 pt-1">
            <label className="text-[11px] font-bold text-slate-600 block">Total Fabric Order Quantity (Yards)</label>
            <input
              type="number"
              value={orderQtyYds}
              onChange={(e) => setOrderQtyYds(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold outline-none focus:ring-1 focus:ring-teal-500"
              placeholder="5000"
            />
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="space-y-4">
            {/* GSM & Linear Weight Block */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-teal-50/40 border border-teal-100 rounded-xl text-center">
                <span className="text-[10px] font-bold text-teal-600 block uppercase mb-1">Calculated Fabric GSM</span>
                <span className="text-2xl font-bold text-teal-700">{results.calculatedGsm.toFixed(1)}</span>
                <span className="text-[10px] text-teal-500 block mt-0.5">grams / m²</span>
              </div>
              <div className="p-3 bg-indigo-50/40 border border-indigo-100 rounded-xl text-center">
                <span className="text-[10px] font-bold text-indigo-600 block uppercase mb-1">Weight / Linear Yard</span>
                <span className="text-xl font-bold text-indigo-700">{results.weightPerLinearYardG.toFixed(1)} g</span>
                <span className="text-[10px] text-indigo-500 block mt-0.5">({results.weightPerLinearYardLbs.toFixed(2)} lbs)</span>
              </div>
            </div>

            {/* GSM Distribution Percentage Chart/Summary */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs space-y-1.5 text-slate-600">
              <div className="flex justify-between font-medium">
                <span>Warp weight component:</span>
                <span className="font-bold text-blue-600">{results.warpWeightGsm.toFixed(1)} g/m² ({((results.warpWeightGsm / results.calculatedGsm) * 100).toFixed(0)}%)</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Weft weight component:</span>
                <span className="font-bold text-indigo-600">{results.weftWeightGsm.toFixed(1)} g/m² ({((results.weftWeightGsm / results.calculatedGsm) * 100).toFixed(0)}%)</span>
              </div>
            </div>

            {/* Total Order Yarn Consumption Requirement */}
            {parseFloat(orderQtyYds) > 0 && (
              <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 px-3 py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-700 block uppercase">Total Yarn Booking Requirement</span>
                </div>
                
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50/30 text-slate-400 font-bold uppercase text-[10px] border-b border-slate-100">
                    <tr>
                      <th className="px-3 py-2">Component</th>
                      <th className="px-3 py-2 text-right">Lbs (Pounds)</th>
                      <th className="px-3 py-2 text-right">Kg (Kilograms)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-slate-700">
                    <tr>
                      <td className="px-3 py-2 font-medium text-blue-600">Warp Yarn</td>
                      <td className="px-3 py-2 text-right font-bold">{results.totalWarpLbs.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                      <td className="px-3 py-2 text-right font-semibold">{results.totalWarpKg.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium text-indigo-600">Weft Yarn</td>
                      <td className="px-3 py-2 text-right font-bold">{results.totalWeftLbs.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                      <td className="px-3 py-2 text-right font-semibold">{results.totalWeftKg.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                    </tr>
                    <tr className="bg-slate-50/50 font-bold border-t border-slate-100">
                      <td className="px-3 py-2 text-slate-800 flex items-center gap-1">
                        Total Yarn <ArrowRight className="h-3 w-3" />
                      </td>
                      <td className="px-3 py-2 text-right text-teal-600 text-sm">
                        {results.totalYarnLbs.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                      </td>
                      <td className="px-3 py-2 text-right text-teal-600 text-sm">
                        {results.totalYarnKg.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolCard>
  );
};

export default WovenYarnConsumption;
