
import React, { useState, useMemo } from 'react';
import { Droplets } from 'lucide-react';
import ToolCard from './ToolCard';

const DyeingRecipeCalculator: React.FC = () => {
    const [fabricWeight, setFabricWeight] = useState<string>("150");
    const [mlRatio, setMlRatio] = useState<string>("8");
    const [dyePercent, setDyePercent] = useState<string>("2.5");
    const [saltPercent, setSaltPercent] = useState<string>("60");
    const [sodaPercent, setSodaPercent] = useState<string>("20");

    const recipe = useMemo(() => {
        const weightKg = parseFloat(fabricWeight);
        const lRatio = parseFloat(mlRatio);
        const dyeP = parseFloat(dyePercent);
        const saltP = parseFloat(saltPercent);
        const sodaP = parseFloat(sodaPercent);

        const inputs = [weightKg, lRatio, dyeP, saltP, sodaP];
        if (inputs.some(val => isNaN(val) || val < 0)) {
            return { water: 0, dye: 0, salt: 0, soda: 0 };
        }

        const water = weightKg * lRatio;
        const weightG = weightKg * 1000;
        const dye = weightG * (dyeP / 100);
        const salt = weightG * (saltP / 100);
        const soda = weightG * (sodaP / 100);

        return { water, dye, salt, soda };
    }, [fabricWeight, mlRatio, dyePercent, saltPercent, sodaPercent]);

    return (
        <ToolCard
            title="Dyeing Recipe Calculator"
            icon={<Droplets className="h-6 w-6" />}
            helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the required amounts of water, dye, and chemicals for a fabric dyeing process based on a standard recipe format.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the total Fabric Weight in kilograms (Kg).</li>
            <li>Enter the Material to Liquor Ratio (M:L Ratio), e.g., 8 for a 1:8 ratio.</li>
            <li>Enter the required percentages for Dye, Salt, and Soda Ash. These are based on the weight of the fabric (OWF).</li>
            <li>The tool will calculate the total quantities needed for the dye bath.</li>
          </ol>
        </div>
      }
        >
            <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="block text-xs font-medium text-slate-500">Fabric (Kg)</label>
                        <input type="number" value={fabricWeight} onChange={e => setFabricWeight(e.target.value)} className="w-full p-1.5 border rounded-md bg-white"/>
                    </div>
                     <div>
                        <label className="block text-xs font-medium text-slate-500">M:L Ratio (1:X)</label>
                        <input type="number" value={mlRatio} onChange={e => setMlRatio(e.target.value)} className="w-full p-1.5 border rounded-md bg-white"/>
                    </div>
                </div>
                 <div className="grid grid-cols-3 gap-2">
                    <div>
                        <label className="block text-xs font-medium text-slate-500">Dye %</label>
                        <input type="number" value={dyePercent} onChange={e => setDyePercent(e.target.value)} className="w-full p-1.5 border rounded-md bg-white"/>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500">Salt %</label>
                        <input type="number" value={saltPercent} onChange={e => setSaltPercent(e.target.value)} className="w-full p-1.5 border rounded-md bg-white"/>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500">Soda %</label>
                        <input type="number" value={sodaPercent} onChange={e => setSodaPercent(e.target.value)} className="w-full p-1.5 border rounded-md bg-white"/>
                    </div>
                 </div>
                <div className="space-y-1 pt-1">
                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md">
                        <span className="text-sm font-medium text-slate-700">Total Water</span>
                        <span className="text-sm font-semibold text-teal-700">{recipe.water.toFixed(2)} L</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md">
                        <span className="text-sm font-medium text-slate-700">Dye Required</span>
                        <span className="text-sm font-semibold text-teal-700">{recipe.dye.toFixed(2)} g</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md">
                        <span className="text-sm font-medium text-slate-700">Salt Required</span>
                        <span className="text-sm font-semibold text-teal-700">{recipe.salt.toFixed(2)} g</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-2 rounded-md">
                        <span className="text-sm font-medium text-slate-700">Soda Required</span>
                        <span className="text-sm font-semibold text-teal-700">{recipe.soda.toFixed(2)} g</span>
                    </div>
                </div>
            </div>
        </ToolCard>
    );
};

export default DyeingRecipeCalculator;
