
import React, { useState, useMemo } from 'react';
import { Activity } from 'lucide-react';
import ToolCard from './ToolCard';

const KnittingProductionCalculator: React.FC = () => {
    const [dia, setDia] = useState<string>("30");
    const [gauge, setGauge] = useState<string>("24");
    const [rpm, setRpm] = useState<string>("25");
    const [feeders, setFeeders] = useState<string>("90");
    const [sl, setSl] = useState<string>("2.8");
    const [yarnCount, setYarnCount] = useState<string>("30");
    const [efficiency, setEfficiency] = useState<string>("85");

    const productionKgPerDay = useMemo(() => {
        const machineDia = parseFloat(dia);
        const machineGauge = parseFloat(gauge);
        const machineRpm = parseFloat(rpm);
        const numFeeders = parseFloat(feeders);
        const stitchLength = parseFloat(sl);
        const ne = parseFloat(yarnCount);
        const eff = parseFloat(efficiency);

        const inputs = [machineDia, machineGauge, machineRpm, numFeeders, stitchLength, ne, eff];
        if (inputs.some(val => isNaN(val) || val <= 0)) {
            return 0;
        }

        // Weight (g) per minute = ( (π * Dia(inch)*25.4 * Gauge * SL(mm)) * RPM * Feeders ) / (1000 * 1.693 * Ne)
        const yarnLengthPerMinMeters = (Math.PI * (machineDia * 25.4) * machineGauge * stitchLength * machineRpm * numFeeders) / 1000;
        const yarnWeightPerMinGrams = yarnLengthPerMinMeters / (1.693 * ne);
        const productionKgDay = (yarnWeightPerMinGrams * 60 * 24 * (eff / 100)) / 1000;

        return productionKgDay;
    }, [dia, gauge, rpm, feeders, sl, yarnCount, efficiency]);

    return (
        <ToolCard
            title="Knitting Production"
            icon={<Activity className="h-6 w-6" />}
            helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool forecasts the daily production output of a circular knitting machine in kilograms (Kg). It&apos;s used for production planning and machine performance analysis.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <p>Enter the technical parameters of the knitting machine and yarn:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Machine Diameter (inches) & Gauge</li>
            <li>RPM (Revolutions Per Minute) & number of Feeders</li>
            <li>Stitch Length (mm) & Yarn Count (Ne)</li>
            <li>Overall machine Efficiency percentage.</li>
          </ul>
          <p>The tool will estimate the total production in Kg for a 24-hour period.</p>
        </div>
      }
        >
            <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Machine Dia</label>
                        <input type="number" value={dia} onChange={e => setDia(e.target.value)} className="w-full p-2 border rounded-md bg-white text-right outline-none focus:ring-1 focus:ring-teal-500" placeholder="30" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Gauge</label>
                        <input type="number" value={gauge} onChange={e => setGauge(e.target.value)} className="w-full p-2 border rounded-md bg-white text-right outline-none focus:ring-1 focus:ring-teal-500" placeholder="24" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">RPM</label>
                        <input type="number" value={rpm} onChange={e => setRpm(e.target.value)} className="w-full p-2 border rounded-md bg-white text-right outline-none focus:ring-1 focus:ring-teal-500" placeholder="25" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Feeders</label>
                        <input type="number" value={feeders} onChange={e => setFeeders(e.target.value)} className="w-full p-2 border rounded-md bg-white text-right outline-none focus:ring-1 focus:ring-teal-500" placeholder="90" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">SL (mm)</label>
                        <input type="number" value={sl} onChange={e => setSl(e.target.value)} className="w-full p-2 border rounded-md bg-white text-right outline-none focus:ring-1 focus:ring-teal-500" placeholder="2.8" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Yarn Count</label>
                        <input type="number" value={yarnCount} onChange={e => setYarnCount(e.target.value)} className="w-full p-2 border rounded-md bg-white text-right outline-none focus:ring-1 focus:ring-teal-500" placeholder="30" />
                    </div>
                </div>
                
                <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase">Efficiency (%)</label>
                    <input type="number" value={efficiency} onChange={e => setEfficiency(e.target.value)} className="w-full p-2 border rounded-md bg-white outline-none focus:ring-1 focus:ring-teal-500" placeholder="85"/>
                </div>

                <div className="text-center pt-4 border-t border-slate-100">
                    <p className="text-sm text-slate-500 mb-1">Production / Day</p>
                    <p className="text-3xl font-bold text-teal-600">
                        {productionKgPerDay.toLocaleString(undefined, { maximumFractionDigits: 0 })} Kg
                    </p>
                </div>
            </div>
        </ToolCard>
    );
};

export default KnittingProductionCalculator;
