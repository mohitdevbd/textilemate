
import React, { useState, useMemo } from 'react';
import { RefreshCw } from 'lucide-react';
import ToolCard from './ToolCard';

const YarnCountConverter: React.FC = () => {
  const [inputValue, setInputValue] = useState<string>('30');
  const [fromSystem, setFromSystem] = useState<string>('Ne');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSystemChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFromSystem(e.target.value);
  };

  const conversions = useMemo(() => {
    const value = parseFloat(inputValue);
    if (isNaN(value) || value <= 0) {
      return { ne: 0, nm: 0, denier: 0, tex: 0 };
    }

    let neBase = 0;
    switch (fromSystem) {
      case 'Ne':
        neBase = value;
        break;
      case 'Nm':
        neBase = value * 0.5905;
        break;
      case 'Denier':
        neBase = 5315 / value;
        break;
      case 'Tex':
        neBase = 590.5 / value;
        break;
      default:
        neBase = 0;
    }

    if (neBase <= 0) {
      return { ne: 0, nm: 0, denier: 0, tex: 0 };
    }

    return {
      ne: neBase,
      nm: neBase * 1.693,
      denier: 5315 / neBase,
      tex: 590.5 / neBase,
    };
  }, [inputValue, fromSystem]);

  const formatResult = (value: number) => {
    return value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  const resultFields = [
      { label: "English Count (Ne)", value: conversions.ne },
      { label: "Metric Count (Nm)", value: conversions.nm },
      { label: "Denier (D)", value: conversions.denier },
      { label: "Tex (Tex)", value: conversions.tex },
  ];

  return (
    <ToolCard
      title="Yarn Count Converter"
      icon={<RefreshCw className="h-6 w-6" />}
      helpContent={
        <div className="space-y-4">
          <p>This tool converts yarn count values between four common systems: Ne (English Count), Nm (Metric Count), Denier, and Tex.</p>
          <div className="space-y-2">
            <p className="font-bold text-blue-900">How to use:</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-600">
              <li>Enter the yarn count value you want to convert.</li>
              <li>Select the unit system of your input value.</li>
              <li>The tool will automatically display the equivalent values in all four systems.</li>
            </ol>
          </div>
        </div>
      }
    >
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="tool-input-group">
            <label htmlFor="inputValue">Input Value</label>
            <input
              type="number"
              id="inputValue"
              value={inputValue}
              onChange={handleInputChange}
              className="tool-input"
              placeholder="e.g., 30"
            />
          </div>
          <div className="tool-input-group">
            <label htmlFor="fromSystem">From System</label>
            <div className="relative">
              <select
                id="fromSystem"
                value={fromSystem}
                onChange={handleSystemChange}
                className="tool-select appearance-none"
              >
                <option>Ne</option>
                <option>Nm</option>
                <option>Denier</option>
                <option>Tex</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {resultFields.map(field => (
            <div key={field.label} className="tool-result flex justify-between items-center hover:border-blue-200 transition-colors">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Result</span>
                <span className="text-sm font-medium text-slate-600">{field.label}</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">
                  {formatResult(field.value)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolCard>
  );
};

export default YarnCountConverter;
