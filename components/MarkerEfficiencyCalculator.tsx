
import React, { useState, useMemo } from 'react';
import { Maximize } from 'lucide-react';
import ToolCard from './ToolCard';

const MarkerEfficiencyCalculator: React.FC = () => {
  const [patternArea, setPatternArea] = useState<string>('1.25');
  const [markerLength, setMarkerLength] = useState<string>('1.5');
  const [markerWidth, setMarkerWidth] = useState<string>('1');

  const efficiency = useMemo(() => {
    const pArea = parseFloat(patternArea);
    const mLength = parseFloat(markerLength);
    const mWidth = parseFloat(markerWidth);

    if (isNaN(pArea) || isNaN(mLength) || isNaN(mWidth) || pArea <= 0 || mLength <= 0 || mWidth <= 0) {
      return 0;
    }
    const markerArea = mLength * mWidth;
    if (markerArea === 0) return 0;

    return (pArea / markerArea) * 100;
  }, [patternArea, markerLength, markerWidth]);

  return (
    <ToolCard
      title="Marker Efficiency"
      icon={<Maximize className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool calculates the efficiency of a cutting marker, which represents the percentage of fabric utilized by the pattern pieces. A higher efficiency means less fabric wastage.</p>
          <p className="font-semibold mt-2">How to use:</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Enter the Total Pattern Area in square meters (m²). This is the sum of the areas of all garment pieces in the marker.</li>
            <li>Enter the Marker Length and Marker Width in meters (m).</li>
            <li>The tool will calculate the marker&apos;s efficiency percentage.</li>
          </ol>
          <p className="font-semibold mt-2">Goal:</p>
          <p>Aim for the highest possible efficiency to reduce fabric costs and improve sustainability.</p>
        </div>
      }
    >
      <div className="space-y-3">
        <div>
            <label htmlFor="patternArea" className="block text-sm font-medium text-slate-600 mb-1">Total Pattern Area (m²)</label>
            <input type="number" id="patternArea" value={patternArea} onChange={(e) => setPatternArea(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 1.25" />
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div>
                <label htmlFor="markerLength" className="block text-sm font-medium text-slate-600 mb-1">Marker L (m)</label>
                <input type="number" id="markerLength" value={markerLength} onChange={(e) => setMarkerLength(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 1.5" />
            </div>
            <div>
                <label htmlFor="markerWidth" className="block text-sm font-medium text-slate-600 mb-1">Marker W (m)</label>
                <input type="number" id="markerWidth" value={markerWidth} onChange={(e) => setMarkerWidth(e.target.value)} className="w-full p-2 border rounded-md bg-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500" placeholder="e.g., 1" />
            </div>
        </div>
        <div className="text-center pt-2">
            <p className="text-sm text-slate-500 mb-1">Marker Efficiency</p>
            <p className="text-3xl font-bold text-teal-600">{efficiency.toFixed(2)}%</p>
        </div>
      </div>
    </ToolCard>
  );
};

export default MarkerEfficiencyCalculator;
