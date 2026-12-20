import React, { useState, useMemo } from 'react';
import { Ship, Percent, Info } from 'lucide-react';
import ToolCard from './ToolCard';

interface ContainerSpecs {
  name: string;
  shortName: string;
  lengthM: number;
  widthM: number;
  heightM: number;
  volumeCbm: number;
  maxWeightKg: number;
}

const CONTAINERS: ContainerSpecs[] = [
  {
    name: "20' Standard GP (General Purpose)",
    shortName: "20ft GP",
    lengthM: 5.898,
    widthM: 2.352,
    heightM: 2.393,
    volumeCbm: 33.2,
    maxWeightKg: 28200,
  },
  {
    name: "40' Standard GP (General Purpose)",
    shortName: "40ft GP",
    lengthM: 12.025,
    widthM: 2.352,
    heightM: 2.393,
    volumeCbm: 67.7,
    maxWeightKg: 26700,
  },
  {
    name: "40' High Cube HC",
    shortName: "40ft HC",
    lengthM: 12.025,
    widthM: 2.352,
    heightM: 2.698,
    volumeCbm: 76.4,
    maxWeightKg: 26500,
  }
];

const ContainerStuffingCalculator: React.FC = () => {
  const [cLen, setCLen] = useState<string>("60"); // cm
  const [cWid, setCWid] = useState<string>("40"); // cm
  const [cHei, setCHei] = useState<string>("30"); // cm
  const [cWeight, setCWeight] = useState<string>("12"); // kg per carton
  const [totalCartons, setTotalCartons] = useState<string>("200");

  const results = useMemo(() => {
    const lCm = parseFloat(cLen);
    const wCm = parseFloat(cWid);
    const hCm = parseFloat(cHei);
    const wKg = parseFloat(cWeight);
    const totalC = parseInt(totalCartons, 10);

    if ([lCm, wCm, hCm].some(v => isNaN(v) || v <= 0)) {
      return null;
    }

    const lM = lCm / 100;
    const wM = wCm / 100;
    const hM = hCm / 100;

    const cartonCbm = lM * wM * hM;
    const totalShipmentCbm = isNaN(totalC) || totalC <= 0 ? 0 : cartonCbm * totalC;
    const totalShipmentWeight = isNaN(totalC) || totalC <= 0 || isNaN(wKg) ? 0 : wKg * totalC;

    const containerStuffing = CONTAINERS.map(container => {
      // We can check 6 standard orientations to find the best fit!
      const orientations = [
        // LWH
        { l: lM, w: wM, h: hM },
        // LHW
        { l: lM, w: hM, h: wM },
        // WLH
        { l: wM, w: lM, h: hM },
        // WHL
        { l: wM, w: hM, h: lM },
        // HLW
        { l: hM, w: lM, h: wM },
        // HWL
        { l: hM, w: wM, h: lM }
      ];

      let bestFit = 0;
      orientations.forEach(opt => {
        if (opt.l > 0 && opt.w > 0 && opt.h > 0) {
          const fit = Math.floor(container.lengthM / opt.l) * 
                      Math.floor(container.widthM / opt.w) * 
                      Math.floor(container.heightM / opt.h);
          if (fit > bestFit) {
            bestFit = fit;
          }
        }
      });

      // Volume based max (theoretical upper limit)
      const theoreticalVolumeMax = Math.floor(container.volumeCbm / cartonCbm);

      // Practical safety fit (generally 90% of structural best fit due to packing gaps, bulging)
      const practicalMaxFit = Math.floor(bestFit * 0.92);

      // How many containers of this type are needed for the user's total shipment
      const containerCountNeeded = totalC > 0 && practicalMaxFit > 0 
        ? Math.ceil(totalC / practicalMaxFit) 
        : 0;

      // Volume utilization for a single fully loaded container
      const fullyLoadedVolUtil = bestFit > 0 ? ((bestFit * cartonCbm) / container.volumeCbm) * 100 : 0;

      // Current utilization percentage if stuffing all cartons into a single container of this type
      const currentShipmentVolUtil = totalC > 0 ? (totalShipmentCbm / container.volumeCbm) * 100 : 0;
      const currentShipmentWeightUtil = totalShipmentWeight > 0 ? (totalShipmentWeight / container.maxWeightKg) * 100 : 0;

      return {
        ...container,
        bestFit,
        practicalMaxFit,
        theoreticalVolumeMax,
        containerCountNeeded,
        fullyLoadedVolUtil,
        currentShipmentVolUtil,
        currentShipmentWeightUtil,
      };
    });

    return {
      cartonCbm,
      totalShipmentCbm,
      totalShipmentWeight,
      containerStuffing
    };
  }, [cLen, cWid, cHei, cWeight, totalCartons]);

  return (
    <ToolCard
      title="Container Stuffing Calculator"
      icon={<Ship className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-3">
          <p className="font-semibold">What it does:</p>
          <p>
            Calculates how many export cartons can be loaded into standard shipping containers (20GP, 40GP, 40HC).
            It checks multiple 3D spatial alignment orientations to maximize stuffing efficiency.
          </p>
          <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-xs space-y-1.5">
            <p className="font-bold text-blue-900 flex items-center gap-1">
              <Info className="h-3 w-3" /> Standard Container Capacities:
            </p>
            <ul className="list-disc list-inside space-y-0.5 text-blue-800">
              <li><strong>20ft GP:</strong> ~33.2 CBM / max 28.2 tons</li>
              <li><strong>40ft GP:</strong> ~67.7 CBM / max 26.7 tons</li>
              <li><strong>40ft HC:</strong> ~76.4 CBM / max 26.5 tons</li>
            </ul>
          </div>
          <p className="text-xs text-slate-500">
            *Practical loading efficiency is typically estimated at 90-95% of the ideal mathematical fit due to carton swelling, cardboard thickness, and stacking discrepancies.
          </p>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Input Parameters */}
        <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Carton Dimensions & Weight</span>
          
          <div className="grid grid-cols-4 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase block">Length (cm)</label>
              <input
                type="number"
                value={cLen}
                onChange={(e) => setCLen(e.target.value)}
                className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="60"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase block">Width (cm)</label>
              <input
                type="number"
                value={cWid}
                onChange={(e) => setCWid(e.target.value)}
                className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="40"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase block">Height (cm)</label>
              <input
                type="number"
                value={cHei}
                onChange={(e) => setCHei(e.target.value)}
                className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="30"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase block">Weight (kg)</label>
              <input
                type="number"
                value={cWeight}
                onChange={(e) => setCWeight(e.target.value)}
                className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-teal-500"
                placeholder="12"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 block">Total Cartons to Ship</label>
              <input
                type="number"
                value={totalCartons}
                onChange={(e) => setTotalCartons(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-teal-500 font-semibold"
                placeholder="200"
              />
            </div>
            
            <div className="bg-white px-3 py-2 border border-slate-200 rounded-lg flex flex-col justify-center">
              <span className="text-[10px] font-bold text-slate-400 block uppercase">Single Carton CBM</span>
              <span className="text-sm font-bold text-slate-700">
                {results ? results.cartonCbm.toFixed(4) : "0.0000"} m³
              </span>
            </div>
          </div>
        </div>

        {/* Global Shipment Metrics */}
        {results && results.totalShipmentCbm > 0 && (
          <div className="grid grid-cols-2 gap-3 bg-teal-50/40 p-3 rounded-xl border border-teal-50">
            <div>
              <span className="text-[10px] font-bold text-teal-600 uppercase block">Total Shipment Vol</span>
              <span className="text-base font-bold text-teal-800">{results.totalShipmentCbm.toFixed(2)} CBM</span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-teal-600 uppercase block">Total Shipment Weight</span>
              <span className="text-base font-bold text-teal-800">{results.totalShipmentWeight.toLocaleString()} kg</span>
            </div>
          </div>
        )}

        {/* Container Loading Options */}
        {results && (
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Stuffing & Plan Analysis</span>
            
            <div className="space-y-4">
              {results.containerStuffing.map((container, idx) => {
                const percentFullCbm = Math.min(100, container.currentShipmentVolUtil);
                const percentFullWt = Math.min(100, container.currentShipmentWeightUtil);
                const isOverweight = container.currentShipmentWeightUtil > 100;

                return (
                  <div key={idx} className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-slate-200 transition-all space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                      <span className="font-bold text-slate-800 text-sm">{container.name}</span>
                      <div className="bg-slate-100 px-2 py-0.5 rounded text-[10px] font-bold text-slate-600 uppercase">
                        Cap: {container.volumeCbm} CBM
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="text-center p-2 bg-slate-50 rounded-lg">
                        <span className="text-[9px] font-bold text-slate-400 uppercase block">Max Ideal Fit</span>
                        <span className="text-base font-bold text-slate-700">{container.bestFit}</span>
                        <span className="text-[9px] text-slate-400 block">cartons</span>
                      </div>
                      <div className="text-center p-2 bg-teal-50/40 rounded-lg border border-teal-50/50">
                        <span className="text-[9px] font-bold text-teal-600 uppercase block">Practical Fit</span>
                        <span className="text-base font-bold text-teal-700">{container.practicalMaxFit}</span>
                        <span className="text-[9px] text-teal-500 block">(-8% safety)</span>
                      </div>
                      <div className="text-center p-2 bg-indigo-50/40 rounded-lg border border-indigo-50/50">
                        <span className="text-[9px] font-bold text-indigo-600 uppercase block">Required</span>
                        <span className="text-base font-bold text-indigo-700">
                          {container.containerCountNeeded} {container.containerCountNeeded === 1 ? 'Cont.' : 'Conts.'}
                        </span>
                        <span className="text-[9px] text-indigo-500 block">for shipment</span>
                      </div>
                    </div>

                    {/* Volumetric Progress Bar */}
                    {parseInt(totalCartons, 10) > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex justify-between text-[10px] font-semibold text-slate-500">
                          <span className="flex items-center gap-0.5">
                            <Percent className="h-3 w-3" /> Volume Utilization (Single Container)
                          </span>
                          <span className={container.currentShipmentVolUtil > 100 ? "text-amber-600 font-bold" : ""}>
                            {container.currentShipmentVolUtil.toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              container.currentShipmentVolUtil > 100 
                                ? 'bg-amber-500' 
                                : container.currentShipmentVolUtil > 80 
                                ? 'bg-emerald-500' 
                                : 'bg-blue-500'
                            }`}
                            style={{ width: `${percentFullCbm}%` }}
                          />
                        </div>
                        
                        {/* Weight Progress Bar */}
                        {parseFloat(cWeight) > 0 && (
                          <div className="space-y-1 pt-1">
                            <div className="flex justify-between text-[10px] font-semibold text-slate-500">
                              <span>Weight Utilization ({container.maxWeightKg.toLocaleString()}kg max)</span>
                              <span className={isOverweight ? "text-red-500 font-bold" : ""}>
                                {container.currentShipmentWeightUtil.toFixed(1)}%
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full transition-all duration-500 ${
                                  isOverweight ? 'bg-red-500' : 'bg-slate-400'
                                }`}
                                style={{ width: `${percentFullWt}%` }}
                              />
                            </div>
                            {isOverweight && (
                              <p className="text-[9px] font-bold text-red-500 text-right uppercase">
                                *Warning: Exceeds Maximum Container Payload Weight Limit!
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </ToolCard>
  );
};

export default ContainerStuffingCalculator;
