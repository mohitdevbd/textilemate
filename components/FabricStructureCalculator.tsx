import React, { useState, useMemo } from 'react';
import { Layers } from 'lucide-react';
import ToolCard from './ToolCard';

const FabricStructureCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'density' | 'crimp' | 'gsm_weight'>('density');

  // Tab 1: EPI / PPI & Cover Factor State
  const [totalWarpEnds, setTotalWarpEnds] = useState<string>('4000');
  const [fabricWidthInches, setFabricWidthInches] = useState<string>('60');
  const [totalWeftPicks, setTotalWeftPicks] = useState<string>('3000');
  const [fabricLengthInches, setFabricLengthInches] = useState<string>('50');
  const [warpNe, setWarpNe] = useState<string>('30');
  const [weftNe, setWeftNe] = useState<string>('30');

  // Tab 2: Warp & Weft Crimp % State
  const [straightWarpLength, setStraightWarpLength] = useState<string>('105');
  const [warpFabricLength, setWarpFabricLength] = useState<string>('100');
  const [weftYarnLength, setWeftYarnLength] = useState<string>('168');
  const [weftFabricWidth, setWeftFabricWidth] = useState<string>('160');

  // Tab 3: Weight & GSM State
  const [sampleWeightG, setSampleWeightG] = useState<string>('5');
  const [sampleLengthCm, setSampleLengthCm] = useState<string>('10');
  const [sampleWidthCm, setSampleWidthCm] = useState<string>('10');
  
  const [fabricGsm, setFabricGsm] = useState<string>('150');
  const [fabricWidthM, setFabricWidthM] = useState<string>('1.5');

  // --- Calculations ---

  // Tab 1: EPI / PPI & Cover Factor
  const densityResults = useMemo(() => {
    const warpEnds = parseFloat(totalWarpEnds);
    const widthInch = parseFloat(fabricWidthInches);
    const weftPicks = parseFloat(totalWeftPicks);
    const lengthInch = parseFloat(fabricLengthInches);
    const wNe = parseFloat(warpNe);
    const yNe = parseFloat(weftNe);

    const epi = !isNaN(warpEnds) && !isNaN(widthInch) && widthInch > 0 ? (warpEnds / widthInch) : 0;
    const ppi = !isNaN(weftPicks) && !isNaN(lengthInch) && lengthInch > 0 ? (weftPicks / lengthInch) : 0;

    let warpCF = 0;
    let weftCF = 0;
    let totalCF = 0;

    if (epi > 0 && !isNaN(wNe) && wNe > 0) {
      warpCF = epi / Math.sqrt(wNe);
    }
    if (ppi > 0 && !isNaN(yNe) && yNe > 0) {
      weftCF = ppi / Math.sqrt(yNe);
    }
    if (warpCF > 0 || weftCF > 0) {
      // Total Cover Factor formula
      totalCF = warpCF + weftCF - (warpCF * weftCF / 28);
    }

    return { epi, ppi, warpCF, weftCF, totalCF };
  }, [totalWarpEnds, fabricWidthInches, totalWeftPicks, fabricLengthInches, warpNe, weftNe]);

  // Tab 2: Warp & Weft Crimp %
  const crimpResults = useMemo(() => {
    const straightW = parseFloat(straightWarpLength);
    const fabricL = parseFloat(warpFabricLength);
    const yarnL = parseFloat(weftYarnLength);
    const fabricW = parseFloat(weftFabricWidth);

    const warpCrimp = !isNaN(straightW) && !isNaN(fabricL) && fabricL > 0 
      ? ((straightW - fabricL) / fabricL) * 100 
      : 0;

    const weftCrimp = !isNaN(yarnL) && !isNaN(fabricW) && fabricW > 0 
      ? ((yarnL - fabricW) / fabricW) * 100 
      : 0;

    return { warpCrimp, weftCrimp };
  }, [straightWarpLength, warpFabricLength, weftYarnLength, weftFabricWidth]);

  // Tab 3: Weight & GSM
  const gsmWeightResults = useMemo(() => {
    const weightG = parseFloat(sampleWeightG);
    const lengthCm = parseFloat(sampleLengthCm);
    const widthCm = parseFloat(sampleWidthCm);
    const gsmVal = parseFloat(fabricGsm);
    const widthM = parseFloat(fabricWidthM);

    // Area in m^2 = (length cm * width cm) / 10000
    const areaM2 = (!isNaN(lengthCm) && !isNaN(widthCm) && lengthCm > 0 && widthCm > 0)
      ? (lengthCm * widthCm) / 10000
      : 0;

    const calculatedGsm = areaM2 > 0 && !isNaN(weightG)
      ? weightG / areaM2
      : 0;

    const weightPerMeter = !isNaN(gsmVal) && !isNaN(widthM)
      ? gsmVal * widthM
      : 0;

    return { calculatedGsm, weightPerMeter };
  }, [sampleWeightG, sampleLengthCm, sampleWidthCm, fabricGsm, fabricWidthM]);

  return (
    <ToolCard
      title="Fabric Structure & Crimp"
      icon={<Layers className="h-6 w-6" />}
      helpContent={
        <div className="space-y-4">
          <p>This comprehensive tool implements standard woven fabric construction formulas as used by textile professionals:</p>
          <div className="space-y-2">
            <p className="font-bold text-blue-900 text-sm">Formulas included:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm">
              <li><strong>EPI (Ends Per Inch):</strong> Total Warp Ends &divide; Fabric Width (inches)</li>
              <li><strong>PPI (Picks Per Inch):</strong> Total Weft Picks &divide; Fabric Length (inches)</li>
              <li><strong>Cover Factor (Warp/Weft):</strong> EPI / &radic;Ne or PPI / &radic;Ne</li>
              <li><strong>Warp Crimp %:</strong> ((Straight yarn length - Fabric length) / Fabric length) &times; 100</li>
              <li><strong>Weft Crimp %:</strong> ((Yarn length - Fabric width) / Fabric width) &times; 100</li>
              <li><strong>Fabric GSM:</strong> Weight (g) &divide; Area (m²)</li>
              <li><strong>Weight per Meter:</strong> GSM &times; Width (m)</li>
            </ul>
          </div>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 p-1 bg-slate-50 rounded-xl">
          <button
            onClick={() => setActiveTab('density')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'density'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-100'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            EPI/PPI & Cover Factor
          </button>
          <button
            onClick={() => setActiveTab('crimp')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'crimp'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-100'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Warp/Weft Crimp %
          </button>
          <button
            onClick={() => setActiveTab('gsm_weight')}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'gsm_weight'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-100'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            GSM & Weight/Meter
          </button>
        </div>

        {/* Tab 1: EPI/PPI & Cover Factor */}
        {activeTab === 'density' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">Warp (EPI) & Cover Factor</span>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Total Warp Ends</label>
                  <input
                    type="number"
                    value={totalWarpEnds}
                    onChange={(e) => setTotalWarpEnds(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 4000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Warp Width (inches)</label>
                  <input
                    type="number"
                    value={fabricWidthInches}
                    onChange={(e) => setFabricWidthInches(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 60"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Warp Yarn Count (Ne)</label>
                  <input
                    type="number"
                    value={warpNe}
                    onChange={(e) => setWarpNe(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 30"
                  />
                </div>
              </div>

              <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider block">Weft (PPI) & Cover Factor</span>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Total Weft Picks</label>
                  <input
                    type="number"
                    value={totalWeftPicks}
                    onChange={(e) => setTotalWeftPicks(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 3000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Weft Length (inches)</label>
                  <input
                    type="number"
                    value={fabricLengthInches}
                    onChange={(e) => setFabricLengthInches(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Weft Yarn Count (Ne)</label>
                  <input
                    type="number"
                    value={weftNe}
                    onChange={(e) => setWeftNe(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 30"
                  />
                </div>
              </div>
            </div>

            {/* Tab 1 Results */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50/30 p-3 rounded-lg border border-blue-50 flex justify-between items-center">
                  <span className="text-xs font-semibold text-slate-600">Ends Per Inch (EPI)</span>
                  <span className="text-base font-bold text-blue-700">{densityResults.epi.toFixed(2)}</span>
                </div>
                <div className="bg-indigo-50/30 p-3 rounded-lg border border-indigo-50 flex justify-between items-center">
                  <span className="text-xs font-semibold text-slate-600">Picks Per Inch (PPI)</span>
                  <span className="text-base font-bold text-indigo-700">{densityResults.ppi.toFixed(2)}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 p-2.5 rounded-lg text-center border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-500 block mb-1">Warp Cover Factor</span>
                  <span className="text-sm font-semibold text-slate-800">{densityResults.warpCF.toFixed(2)}</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg text-center border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-500 block mb-1">Weft Cover Factor</span>
                  <span className="text-sm font-semibold text-slate-800">{densityResults.weftCF.toFixed(2)}</span>
                </div>
                <div className="bg-emerald-50/40 p-2.5 rounded-lg text-center border border-emerald-50">
                  <span className="text-[10px] font-bold text-emerald-600 block mb-1">Total Cover Factor</span>
                  <span className="text-sm font-bold text-emerald-700">{densityResults.totalCF.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Warp & Weft Crimp % */}
        {activeTab === 'crimp' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">Warp Crimp %</span>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Straight Yarn Length (e.g. mm)</label>
                  <input
                    type="number"
                    value={straightWarpLength}
                    onChange={(e) => setStraightWarpLength(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 105"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Fabric Length (e.g. mm)</label>
                  <input
                    type="number"
                    value={warpFabricLength}
                    onChange={(e) => setWarpFabricLength(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 100"
                  />
                </div>
              </div>

              <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider block">Weft Crimp %</span>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Weft Yarn Length (e.g. mm)</label>
                  <input
                    type="number"
                    value={weftYarnLength}
                    onChange={(e) => setWeftYarnLength(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 168"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Fabric Width (e.g. mm)</label>
                  <input
                    type="number"
                    value={weftFabricWidth}
                    onChange={(e) => setWeftFabricWidth(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 160"
                  />
                </div>
              </div>
            </div>

            {/* Tab 2 Results */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50/30 p-3 rounded-lg border border-blue-50 text-center">
                  <span className="text-xs font-semibold text-slate-500 block mb-1">Warp Crimp</span>
                  <span className="text-xl font-bold text-blue-700">{crimpResults.warpCrimp.toFixed(2)}%</span>
                </div>
                <div className="bg-indigo-50/30 p-3 rounded-lg border border-indigo-50 text-center">
                  <span className="text-xs font-semibold text-slate-500 block mb-1">Weft Crimp</span>
                  <span className="text-xl font-bold text-indigo-700">{crimpResults.weftCrimp.toFixed(2)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: GSM & Weight/Meter */}
        {activeTab === 'gsm_weight' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">Calculate GSM from Sample</span>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Sample Weight (g)</label>
                  <input
                    type="number"
                    value={sampleWeightG}
                    onChange={(e) => setSampleWeightG(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-medium text-slate-500 block">Length (cm)</label>
                    <input
                      type="number"
                      value={sampleLengthCm}
                      onChange={(e) => setSampleLengthCm(e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-md text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="10"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-medium text-slate-500 block">Width (cm)</label>
                    <input
                      type="number"
                      value={sampleWidthCm}
                      onChange={(e) => setSampleWidthCm(e.target.value)}
                      className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-md text-xs outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="10"
                    />
                  </div>
                </div>

                <div className="bg-blue-50/30 p-2.5 rounded-lg border border-blue-50 text-center mt-2">
                  <span className="text-[10px] font-bold text-slate-500 block">Calculated GSM</span>
                  <span className="text-lg font-bold text-blue-700">{gsmWeightResults.calculatedGsm.toFixed(2)} g/m²</span>
                </div>
              </div>

              <div className="space-y-3 p-4 bg-slate-50/50 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider block">Fabric Weight Per Meter</span>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Fabric GSM (g/m²)</label>
                  <input
                    type="number"
                    value={fabricGsm}
                    onChange={(e) => setFabricGsm(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 150"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-medium text-slate-500 block">Fabric Width (meters)</label>
                  <input
                    type="number"
                    value={fabricWidthM}
                    onChange={(e) => setFabricWidthM(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. 1.5"
                  />
                </div>

                <div className="bg-indigo-50/30 p-2.5 rounded-lg border border-indigo-50 text-center mt-2">
                  <span className="text-[10px] font-bold text-slate-500 block">Weight Per Meter</span>
                  <span className="text-lg font-bold text-indigo-700">{gsmWeightResults.weightPerMeter.toFixed(2)} g/m</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolCard>
  );
};

export default FabricStructureCalculator;
