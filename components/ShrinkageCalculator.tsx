
import React, { useState, useMemo } from 'react';
import { Minimize2 } from 'lucide-react';
import ToolCard from './ToolCard';

const ShrinkageCalculator: React.FC = () => {
  const [lenBefore, setLenBefore] = useState<string>('100');
  const [lenAfter, setLenAfter] = useState<string>('95');
  const [widthBefore, setWidthBefore] = useState<string>('80');
  const [widthAfter, setWidthAfter] = useState<string>('78');

  const { lengthShrinkage, widthShrinkage } = useMemo(() => {
    const lb = parseFloat(lenBefore);
    const la = parseFloat(lenAfter);
    const wb = parseFloat(widthBefore);
    const wa = parseFloat(widthAfter);

    if (isNaN(lb) || isNaN(la) || isNaN(wb) || isNaN(wa) || lb <= 0 || wb <= 0) {
      return { lengthShrinkage: 0, widthShrinkage: 0 };
    }

    const lenShrink = ((lb - la) / lb) * 100;
    const widShrink = ((wb - wa) / wb) * 100;

    return {
      lengthShrinkage: lenShrink > 0 ? lenShrink : 0,
      widthShrinkage: widShrink > 0 ? widShrink : 0,
    };
  }, [lenBefore, lenAfter, widthBefore, widthAfter]);

  return (
    <ToolCard
      title="Shrinkage Calculator"
      icon={<Minimize2 className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the dimensional stability of a fabric by measuring its shrinkage percentage after washing. This is a critical quality control parameter for textiles.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Take a fabric sample and mark a specific length and width (e.g., 50cm x 50cm).</li>
            <li>Enter these initial dimensions in the &apos;Before wash&apos; fields.</li>
            <li>Wash and dry the sample according to the specified care instructions.</li>
            <li>Measure the marked area again and enter the new dimensions in the &apos;After wash&apos; fields.</li>
            <li>The tool will calculate the length and width shrinkage percentages.</li>
          </ol>
        </div>
      }
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-2">Lengthwise Shrinkage (cm)</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-400 block">Grey Length</span>
              <input type="number" value={lenBefore} onChange={(e) => setLenBefore(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="Grey length"/>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-400 block">Finished Length</span>
              <input type="number" value={lenAfter} onChange={(e) => setLenAfter(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="Finished length"/>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-2">Widthwise Shrinkage (cm)</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-400 block">Grey Width</span>
              <input type="number" value={widthBefore} onChange={(e) => setWidthBefore(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="Grey width"/>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-400 block">Finished Width</span>
              <input type="number" value={widthAfter} onChange={(e) => setWidthAfter(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="Finished width"/>
            </div>
          </div>
        </div>
        <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Length Shrinkage</span>
                <span className="text-md font-semibold text-red-600">{lengthShrinkage.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-md">
                <span className="text-sm font-medium text-slate-700">Width Shrinkage</span>
                <span className="text-md font-semibold text-red-600">{widthShrinkage.toFixed(2)}%</span>
            </div>
        </div>
      </div>
    </ToolCard>
  );
};

export default ShrinkageCalculator;
