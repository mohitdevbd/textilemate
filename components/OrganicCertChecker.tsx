
import React, { useState, useMemo } from 'react';
import { Leaf } from 'lucide-react';
import ToolCard from './ToolCard';

const OrganicCertChecker: React.FC = () => {
  const [percentage, setPercentage] = useState<number>(95);

  const certification = useMemo(() => {
    if (percentage >= 95) {
      return { label: "GOTS Organic", color: "bg-green-600", text: "text-white" };
    } else if (percentage >= 70) {
      return { label: "GOTS Made with Organic", color: "bg-yellow-500", text: "text-white" };
    } else if (percentage >= 5) {
      return { label: "OCS (Organic Content Standard)", color: "bg-orange-500", text: "text-white" };
    } else {
      return { label: "Not Certified Organic", color: "bg-red-600", text: "text-white" };
    }
  }, [percentage]);

  return (
    <ToolCard
      title="Organic Certification"
      icon={<Leaf className="h-6 w-6" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-2">
          <p className="font-semibold">What it does:</p>
          <p>This tool helps you identify the correct organic certification label for a product based on its percentage of certified organic material. It covers the main tiers of the Global Organic Textile Standard (GOTS) and the Organic Content Standard (OCS).</p>
          <p className="font-semibold mt-2">How to use:</p>
          <p>Use the slider to set the percentage of organic material in the product. The tool will instantly display the corresponding certification level.</p>
          <p className="font-semibold mt-2">Certification Tiers:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><span className="font-bold">95-100%:</span> GOTS Organic</li>
            <li><span className="font-bold">70-94%:</span> GOTS Made with Organic</li>
            <li><span className="font-bold">5-69%:</span> OCS (Organic Content Standard)</li>
            <li><span className="font-bold">&lt;5%:</span> Not Certified Organic</li>
          </ul>
        </div>
      }
    >
      <div className="space-y-4 flex flex-col justify-between h-full">
        <div>
            <label htmlFor="organicPercentage" className="block text-sm font-medium text-slate-600 mb-1">Organic Material (%)</label>
            <div className="flex items-center space-x-4">
                <input
                    type="range"
                    id="organicPercentage"
                    min="0"
                    max="100"
                    value={percentage}
                    onChange={(e) => setPercentage(parseInt(e.target.value, 10))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="font-semibold text-teal-700 w-12 text-center">{percentage}%</span>
            </div>
        </div>

        <div className="text-center pt-2">
            <p className={`px-4 py-3 rounded-lg font-bold text-lg ${certification.color} ${certification.text}`}>
            {certification.label}
            </p>
        </div>
      </div>
    </ToolCard>
  );
};

export default OrganicCertChecker;
