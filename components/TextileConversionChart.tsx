import React, { useState, useMemo } from 'react';
import { Ruler, Scale, Scissors, Layers, Boxes, RefreshCw } from 'lucide-react';
import ToolCard from './ToolCard';

const TextileConversionChart: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'length-width' | 'weight-gsm' | 'yarn-count' | 'consumption' | 'production'>('length-width');

  // --- 1. LENGTH & WIDTH CONVERSIONS STATE ---
  const [inchVal, setInchVal] = useState<string>('10');
  const [yardVal, setYardVal] = useState<string>('5');
  const [meterVal, setMeterVal] = useState<string>('5');
  const [footVal, setFootVal] = useState<string>('10');

  // Fabric width specific conversion state
  const [widthInch, setWidthInch] = useState<string>('58');
  const [widthCm, setWidthCm] = useState<string>('147');

  // --- 2. WEIGHT & GSM CONVERSIONS STATE ---
  const [kgVal, setKgVal] = useState<string>('1');
  const [gVal, setGVal] = useState<string>('1000');
  const [lbVal, setLbVal] = useState<string>('2.2046');
  const [ozVal, setOzVal] = useState<string>('35.274');

  // GSM to OZ/yd2 Conversion
  const [gsmVal, setGsmVal] = useState<string>('180');
  const [ozSqYdVal, setOzSqYdVal] = useState<string>('5.31');

  // --- 3. YARN COUNT CONVERSIONS STATE ---
  const [yarnValue, setYarnValue] = useState<string>('30');
  const [yarnSystem, setYarnSystem] = useState<'Ne' | 'Tex' | 'Denier'>('Ne');

  // --- 4. FABRIC CONSUMPTION CONVERSIONS STATE ---
  // Formula 1: Fabric Weight (kg) = GSM * Width(m) * Length(m) / 1000
  const [calcGsm, setCalcGsm] = useState<string>('180');
  const [calcWidthInches, setCalcWidthInches] = useState<string>('58'); // standard width
  const [calcLengthMeters, setCalcLengthMeters] = useState<string>('100');

  // Formula 2: Fabric Meters to Kg: Meters = (Kg * 1000) / (GSM * Width(m))
  const [calcKg, setCalcKg] = useState<string>('20');
  const [calcMetersGsm, setCalcMetersGsm] = useState<string>('180');
  const [calcMetersWidthInches, setCalcMetersWidthInches] = useState<string>('58');

  // --- 5. PRODUCTION UNITS STATE ---
  // Cotton bale to kg (1 bale ≈ 170 kg)
  const [baleVal, setBaleVal] = useState<string>('1');
  const [baleKgVal, setBaleKgVal] = useState<string>('170');

  // Fabric roll to meters (1 roll ≈ 50-100 m)
  const [rollVal, setRollVal] = useState<string>('1');
  const [rollMeterAvg, setRollMeterAvg] = useState<string>('75'); // average 50-100

  // --- LENGTH HANDLERS ---
  const handleLengthChange = (val: string, unit: 'inch' | 'yard' | 'meter' | 'foot') => {
    const num = parseFloat(val);
    if (isNaN(num) || num < 0) {
      if (unit === 'inch') setInchVal(val);
      if (unit === 'yard') setYardVal(val);
      if (unit === 'meter') setMeterVal(val);
      if (unit === 'foot') setFootVal(val);
      return;
    }

    // Convert to other units based on selected input unit
    switch (unit) {
      case 'inch':
        setInchVal(val);
        setYardVal((num / 36).toFixed(4));
        setMeterVal((num * 0.0254).toFixed(4));
        setFootVal((num / 12).toFixed(4));
        break;
      case 'yard':
        setInchVal((num * 36).toFixed(2));
        setYardVal(val);
        setMeterVal((num * 0.9144).toFixed(4));
        setFootVal((num * 3).toFixed(2));
        break;
      case 'meter':
        setInchVal((num * 39.37).toFixed(2));
        setYardVal((num * 1.0936).toFixed(4));
        setMeterVal(val);
        setFootVal((num * 3.2808).toFixed(2));
        break;
      case 'foot':
        setInchVal((num * 12).toFixed(2));
        setYardVal((num / 3).toFixed(4));
        setMeterVal((num * 0.3048).toFixed(4));
        setFootVal(val);
        break;
    }
  };

  // --- WIDTH HANDLERS ---
  const handleWidthChange = (val: string, unit: 'inch' | 'cm') => {
    const num = parseFloat(val);
    if (isNaN(num) || num < 0) {
      if (unit === 'inch') setWidthInch(val);
      if (unit === 'cm') setWidthCm(val);
      return;
    }

    if (unit === 'inch') {
      setWidthInch(val);
      setWidthCm((num * 2.54).toFixed(1));
    } else {
      setWidthCm(val);
      setWidthInch((num / 2.54).toFixed(1));
    }
  };

  const setWidthPreset = (inches: number, cm: number) => {
    setWidthInch(inches.toString());
    setWidthCm(cm.toString());
  };

  // --- WEIGHT HANDLERS ---
  const handleWeightChange = (val: string, unit: 'kg' | 'g' | 'lb' | 'oz') => {
    const num = parseFloat(val);
    if (isNaN(num) || num < 0) {
      if (unit === 'kg') setKgVal(val);
      if (unit === 'g') setGVal(val);
      if (unit === 'lb') setLbVal(val);
      if (unit === 'oz') setOzVal(val);
      return;
    }

    // Convert to other weight units
    switch (unit) {
      case 'kg':
        setKgVal(val);
        setGVal((num * 1000).toFixed(1));
        setLbVal((num * 2.20462).toFixed(4));
        setOzVal((num * 35.274).toFixed(2));
        break;
      case 'g':
        setKgVal((num / 1000).toFixed(4));
        setGVal(val);
        setLbVal((num / 453.59237).toFixed(4));
        setOzVal((num / 28.34952).toFixed(2));
        break;
      case 'lb':
        setKgVal((num * 0.45359).toFixed(4));
        setGVal((num * 453.59).toFixed(1));
        setLbVal(val);
        setOzVal((num * 16).toFixed(2));
        break;
      case 'oz':
        setKgVal((num * 0.02835).toFixed(4));
        setGVal((num * 28.35).toFixed(1));
        setLbVal((num / 16).toFixed(4));
        setOzVal(val);
        break;
    }
  };

  // --- GSM & OZ/YD2 HANDLERS ---
  const handleGsmChange = (val: string) => {
    setGsmVal(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setOzSqYdVal((num / 33.91).toFixed(3));
    } else {
      setOzSqYdVal('');
    }
  };

  const handleOzSqYdChange = (val: string) => {
    setOzSqYdVal(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setGsmVal((num * 33.91).toFixed(1));
    } else {
      setGsmVal('');
    }
  };

  // --- YARN COUNT CONVERSIONS ENGINE ---
  const yarnConversions = useMemo(() => {
    const value = parseFloat(yarnValue);
    if (isNaN(value) || value <= 0) {
      return { Ne: 0, Tex: 0, Denier: 0 };
    }

    let neVal = 0;
    let texVal = 0;
    let denVal = 0;

    if (yarnSystem === 'Ne') {
      neVal = value;
      texVal = 590.5 / value;
      denVal = 5315 / value;
    } else if (yarnSystem === 'Tex') {
      texVal = value;
      neVal = 590.5 / value;
      denVal = value * 9;
    } else {
      // Denier
      denVal = value;
      neVal = 5315 / value;
      texVal = value / 9;
    }

    return {
      Ne: neVal,
      Tex: texVal,
      Denier: denVal
    };
  }, [yarnValue, yarnSystem]);

  // --- FABRIC CONSUMPTION FORMULAS ---
  // Formula 1: Fabric Weight (kg) = GSM * Width(m) * Length(m) / 1000
  const fabricWeightKg = useMemo(() => {
    const g = parseFloat(calcGsm);
    const wInch = parseFloat(calcWidthInches);
    const l = parseFloat(calcLengthMeters);

    if (isNaN(g) || isNaN(wInch) || isNaN(l) || g <= 0 || wInch <= 0 || l <= 0) {
      return 0;
    }

    const widthMeters = (wInch * 2.54) / 10000 * 100; // width in meters: (inches * 2.54) / 100
    // GSM * width(m) * length(m) / 1000 = kg
    return (g * widthMeters * l) / 1000;
  }, [calcGsm, calcWidthInches, calcLengthMeters]);

  // Formula 2: Fabric Meters to Kg: Meters = (Kg * 1000) / (GSM * Width(m))
  const fabricMetersResult = useMemo(() => {
    const kg = parseFloat(calcKg);
    const g = parseFloat(calcMetersGsm);
    const wInch = parseFloat(calcMetersWidthInches);

    if (isNaN(kg) || isNaN(g) || isNaN(wInch) || kg <= 0 || g <= 0 || wInch <= 0) {
      return 0;
    }

    const widthMeters = (wInch * 2.54) / 100;
    // Meters = (Kg * 1000) / (GSM * Width)
    return (kg * 1000) / (g * widthMeters);
  }, [calcKg, calcMetersGsm, calcMetersWidthInches]);

  // Formula 3: Weight of 1 meter = GSM * Width / 1000
  const oneMeterWeightG = useMemo(() => {
    const g = parseFloat(calcGsm);
    const wInch = parseFloat(calcWidthInches);

    if (isNaN(g) || isNaN(wInch) || g <= 0 || wInch <= 0) {
      return 0;
    }

    const widthMeters = (wInch * 2.54) / 100;
    return g * widthMeters; // grams per linear meter
  }, [calcGsm, calcWidthInches]);

  // Estimates: 1kg fabric is how many meters (typically 2.8 - 3.2 depending on GSM and width)
  const estimatedMetersPerKg = useMemo(() => {
    const g = parseFloat(calcGsm);
    const wInch = parseFloat(calcWidthInches);

    if (isNaN(g) || isNaN(wInch) || g <= 0 || wInch <= 0) {
      return { min: 0, max: 0, avg: 0 };
    }

    const widthMeters = (wInch * 2.54) / 100;
    const weightPerMeterKg = (g * widthMeters) / 1000;
    
    if (weightPerMeterKg <= 0) return { min: 0, max: 0, avg: 0 };

    const exactMeters = 1 / weightPerMeterKg;
    
    // Create a realistic range ±7% based on tension and warp/weft shrinkage variations
    return {
      min: exactMeters * 0.93,
      max: exactMeters * 1.07,
      avg: exactMeters
    };
  }, [calcGsm, calcWidthInches]);


  // --- BALE HANDLERS ---
  const handleBaleChange = (val: string) => {
    setBaleVal(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setBaleKgVal((num * 170).toFixed(1));
    } else {
      setBaleKgVal('');
    }
  };

  const handleBaleKgChange = (val: string) => {
    setBaleKgVal(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setBaleVal((num / 170).toFixed(3));
    } else {
      setBaleVal('');
    }
  };

  // --- ROLL HANDLERS ---
  const handleRollChange = (val: string) => {
    setRollVal(val);
  };

  const handleRollMeterAvgChange = (val: string) => {
    setRollMeterAvg(val);
  };

  const calculatedRollMeters = useMemo(() => {
    const rolls = parseFloat(rollVal);
    const avg = parseFloat(rollMeterAvg);
    if (isNaN(rolls) || isNaN(avg) || rolls < 0 || avg < 0) return 0;
    return rolls * avg;
  }, [rollVal, rollMeterAvg]);

  return (
    <ToolCard
      title="Textile Conversion Chart"
      icon={<Ruler className="h-6 w-6 text-indigo-600" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-3">
          <p className="font-semibold text-slate-800">Complete Textile Units & Chart Conversions:</p>
          <p>
            This tool provides interactive calculators matching standard textile conversion charts. 
            Perfect for merchants, garment makers, yarn buyers, and factory managers to convert complex metrics instantly.
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-600 text-xs">
            <li><strong>GSM / Ounce Converter:</strong> Standard conversion between Grams per Square Meter and Ounces per Square Yard (`GSM = oz/yd² × 33.91`).</li>
            <li><strong>Yarn Count Conversions:</strong> Conversions for Ne (English), Denier, and Tex counts based on standard indirect and direct relationships.</li>
            <li><strong>Fabric Weight & Yards:</strong> Formulates real material weight depending on fabric width, length, and weight metrics.</li>
            <li><strong>Production Conversions:</strong> Covers standard industry packaging weights like Cotton Bales (1 Bale ≈ 170 kg) and standard Fabric Rolls.</li>
          </ul>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Navigation Tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 border-b border-slate-100">
          <button
            onClick={() => setActiveSubTab('length-width')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 border whitespace-nowrap transition-all ${
              activeSubTab === 'length-width'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Ruler className="h-3.5 w-3.5" /> Lengths & Widths
          </button>
          <button
            onClick={() => setActiveSubTab('weight-gsm')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 border whitespace-nowrap transition-all ${
              activeSubTab === 'weight-gsm'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Scale className="h-3.5 w-3.5" /> Weights & GSM
          </button>
          <button
            onClick={() => setActiveSubTab('yarn-count')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 border whitespace-nowrap transition-all ${
              activeSubTab === 'yarn-count'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" /> Yarn Counts
          </button>
          <button
            onClick={() => setActiveSubTab('consumption')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 border whitespace-nowrap transition-all ${
              activeSubTab === 'consumption'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Scissors className="h-3.5 w-3.5" /> Fabric Consumption
          </button>
          <button
            onClick={() => setActiveSubTab('production')}
            className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 border whitespace-nowrap transition-all ${
              activeSubTab === 'production'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Boxes className="h-3.5 w-3.5" /> Production Units
          </button>
        </div>

        {/* --- TAB 1: LENGTH & WIDTHS --- */}
        {activeSubTab === 'length-width' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Length conversions */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Ruler className="h-4 w-4 text-blue-500" /> General Length Converter
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Inches (in)</label>
                    <input
                      type="number"
                      value={inchVal}
                      onChange={(e) => handleLengthChange(e.target.value, 'inch')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 in = 2.54 cm</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Yards (yd)</label>
                    <input
                      type="number"
                      value={yardVal}
                      onChange={(e) => handleLengthChange(e.target.value, 'yard')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 yd = 0.9144 m</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Meters (m)</label>
                    <input
                      type="number"
                      value={meterVal}
                      onChange={(e) => handleLengthChange(e.target.value, 'meter')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 m = 1.0936 yd</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Feet (ft)</label>
                    <input
                      type="number"
                      value={footVal}
                      onChange={(e) => handleLengthChange(e.target.value, 'foot')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 ft = 0.3048 m</span>
                  </div>
                </div>
              </div>

              {/* Width conversions */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Layers className="h-4 w-4 text-blue-500" /> Fabric Width Converter
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Width in Inches (&quot;)</label>
                    <input
                      type="number"
                      value={widthInch}
                      onChange={(e) => handleWidthChange(e.target.value, 'inch')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500 font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Width in Centimeters (cm)</label>
                    <input
                      type="number"
                      value={widthCm}
                      onChange={(e) => handleWidthChange(e.target.value, 'cm')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500 font-bold"
                    />
                  </div>
                </div>

                {/* Preset Width buttons */}
                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Standard Width Presets:</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setWidthPreset(44, 112)}
                      className="p-1.5 text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all"
                    >
                      44&quot; / 112 cm
                    </button>
                    <button
                      type="button"
                      onClick={() => setWidthPreset(58, 147)}
                      className="p-1.5 text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all"
                    >
                      58&quot; / 147 cm
                    </button>
                    <button
                      type="button"
                      onClick={() => setWidthPreset(60, 152)}
                      className="p-1.5 text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-lg hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all"
                    >
                      60&quot; / 152 cm
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 italic">Common industry standard widths are highlighted in standard charts.</p>
                </div>
              </div>
            </div>

            {/* General Length Table */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs">
              <span className="font-bold text-slate-700 block mb-2">Length Conversion Quick Table</span>
              <div className="grid grid-cols-4 gap-2 text-center text-slate-500 font-medium">
                <div className="bg-white p-2 rounded border border-slate-100">
                  <p className="font-bold text-slate-700">1 Inch</p>
                  <p>= 2.54 cm</p>
                </div>
                <div className="bg-white p-2 rounded border border-slate-100">
                  <p className="font-bold text-slate-700">1 Yard</p>
                  <p>= 36 Inches</p>
                  <p>= 0.9144 m</p>
                </div>
                <div className="bg-white p-2 rounded border border-slate-100">
                  <p className="font-bold text-slate-700">1 Meter</p>
                  <p>= 39.37 Inches</p>
                  <p>= 1.0936 yd</p>
                </div>
                <div className="bg-white p-2 rounded border border-slate-100">
                  <p className="font-bold text-slate-700">1 Foot</p>
                  <p>= 12 Inches</p>
                  <p>= 0.3048 m</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB 2: WEIGHTS & GSM --- */}
        {activeSubTab === 'weight-gsm' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* General Weights */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Scale className="h-4 w-4 text-emerald-500" /> Weight Unit Converter
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Kilograms (kg)</label>
                    <input
                      type="number"
                      value={kgVal}
                      onChange={(e) => handleWeightChange(e.target.value, 'kg')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 kg = 1000 g</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Grams (g)</label>
                    <input
                      type="number"
                      value={gVal}
                      onChange={(e) => handleWeightChange(e.target.value, 'g')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 g = 0.001 kg</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Pounds (lbs)</label>
                    <input
                      type="number"
                      value={lbVal}
                      onChange={(e) => handleWeightChange(e.target.value, 'lb')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 lb ≈ 453.6 g</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Ounces (oz)</label>
                    <input
                      type="number"
                      value={ozVal}
                      onChange={(e) => handleWeightChange(e.target.value, 'oz')}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">1 oz ≈ 28.35 g</span>
                  </div>
                </div>
              </div>

              {/* GSM / OZ Converter */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Layers className="h-4 w-4 text-emerald-500" /> Fabric Weight (GSM &harr; Oz/yd²)
                </h4>

                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg text-xs text-emerald-800 space-y-1">
                  <p className="font-bold">Conversion Formulas:</p>
                  <p>&bull; <strong>GSM = Oz/yd² &times; 33.91</strong></p>
                  <p>&bull; <strong>Oz/yd² = GSM &divide; 33.91</strong></p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Grams/Sq. Meter (GSM)</label>
                    <input
                      type="number"
                      value={gsmVal}
                      onChange={(e) => handleGsmChange(e.target.value)}
                      className="w-full p-2.5 text-xs border border-slate-200 rounded-lg outline-none font-bold text-slate-700 focus:ring-1 focus:ring-emerald-500"
                      placeholder="e.g. 180"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Ounces/Sq. Yard (Oz/yd²)</label>
                    <input
                      type="number"
                      value={ozSqYdVal}
                      onChange={(e) => handleOzSqYdChange(e.target.value)}
                      className="w-full p-2.5 text-xs border border-slate-200 rounded-lg outline-none font-bold text-slate-700 focus:ring-1 focus:ring-emerald-500"
                      placeholder="e.g. 5.3"
                    />
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 font-medium space-y-1">
                  <p className="font-semibold text-slate-500">Quick Reference Examples:</p>
                  <div className="flex justify-between border-b border-slate-100 py-1">
                    <span>Lightweight T-shirt (130 GSM):</span>
                    <span className="font-bold text-slate-600">≈ 3.83 Oz/yd²</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 py-1">
                    <span>Medium Interlock (200 GSM):</span>
                    <span className="font-bold text-slate-600">≈ 5.90 Oz/yd²</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span>Heavy Denim / Fleece (300 GSM):</span>
                    <span className="font-bold text-slate-600">≈ 8.85 Oz/yd²</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB 3: YARN COUNT CONVERSIONS --- */}
        {activeSubTab === 'yarn-count' && (
          <div className="space-y-4 bg-white p-5 rounded-xl border border-slate-200/60">
            <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <RefreshCw className="h-4 w-4 text-amber-500 animate-spin-slow" /> Yarn Count Conversion Engine
            </h4>

            <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl text-xs text-amber-800 space-y-1">
              <p className="font-bold">Formulas from the Conversion Chart:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] font-mono font-bold mt-1">
                <div>&bull; Ne &harr; Tex: Tex = 590.5 &divide; Ne</div>
                <div>&bull; Tex &harr; Denier: Tex = Denier &divide; 9</div>
                <div>&bull; Ne &harr; Denier: Ne = 5315 &divide; Denier</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 items-end">
              <div className="col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Input Count Value</label>
                <input
                  type="number"
                  value={yarnValue}
                  onChange={(e) => setYarnValue(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none font-bold text-slate-700 focus:ring-1 focus:ring-amber-500"
                  placeholder="e.g. 30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Input System</label>
                <select
                  value={yarnSystem}
                  onChange={(e) => setYarnSystem(e.target.value as 'Ne' | 'Tex' | 'Denier')}
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none bg-slate-50 font-bold text-slate-600 focus:ring-1 focus:ring-amber-500"
                >
                  <option value="Ne">English (Ne)</option>
                  <option value="Tex">Tex (Tex)</option>
                  <option value="Denier">Denier (D)</option>
                </select>
              </div>
            </div>

            {/* Calculated outputs */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">English Count (Ne)</span>
                <span className="text-base font-mono font-bold text-slate-800">
                  {yarnConversions.Ne > 0 ? yarnConversions.Ne.toFixed(2) : '-'}
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Tex (Tex)</span>
                <span className="text-base font-mono font-bold text-slate-800">
                  {yarnConversions.Tex > 0 ? yarnConversions.Tex.toFixed(2) : '-'}
                </span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Denier (Den)</span>
                <span className="text-base font-mono font-bold text-slate-800">
                  {yarnConversions.Denier > 0 ? yarnConversions.Denier.toFixed(2) : '-'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB 4: FABRIC CONSUMPTION --- */}
        {activeSubTab === 'consumption' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Formula 1: GSM to Weight */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Scissors className="h-4 w-4 text-rose-500" /> GSM to Fabric Weight (kg)
                </h4>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-500">
                  <span className="font-bold text-slate-700 block mb-1">Formula:</span>
                  <code>Weight (kg) = GSM &times; Width (m) &times; Length (m) &divide; 1000</code>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">GSM</label>
                    <input
                      type="number"
                      value={calcGsm}
                      onChange={(e) => setCalcGsm(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Width (in)</label>
                    <input
                      type="number"
                      value={calcWidthInches}
                      onChange={(e) => setCalcWidthInches(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Length (m)</label>
                    <input
                      type="number"
                      value={calcLengthMeters}
                      onChange={(e) => setCalcLengthMeters(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none"
                    />
                  </div>
                </div>

                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex justify-between items-center">
                  <span className="text-xs font-bold text-rose-800">Calculated Weight:</span>
                  <span className="text-lg font-mono font-bold text-rose-950">
                    {fabricWeightKg > 0 ? `${fabricWeightKg.toFixed(3)} kg` : '0.000 kg'}
                  </span>
                </div>

                {/* Meter weight helper */}
                <div className="flex justify-between items-center text-xs text-slate-500 pt-1 border-t border-slate-100">
                  <span>1 meter of this fabric weighs:</span>
                  <span className="font-bold text-slate-700">
                    {oneMeterWeightG > 0 ? `${oneMeterWeightG.toFixed(1)} grams` : '-'}
                  </span>
                </div>
              </div>

              {/* Formula 2: Fabric Meters to Weight */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Scissors className="h-4 w-4 text-rose-500" /> Fabric Meters to Kg
                </h4>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-500">
                  <span className="font-bold text-slate-700 block mb-1">Formula:</span>
                  <code>Meters = (Weight (kg) &times; 1000) &divide; (GSM &times; Width (m))</code>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Target Weight (kg)</label>
                    <input
                      type="number"
                      value={calcKg}
                      onChange={(e) => setCalcKg(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">GSM</label>
                    <input
                      type="number"
                      value={calcMetersGsm}
                      onChange={(e) => setCalcMetersGsm(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Width (in)</label>
                    <input
                      type="number"
                      value={calcMetersWidthInches}
                      onChange={(e) => setCalcMetersWidthInches(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none"
                    />
                  </div>
                </div>

                <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex justify-between items-center">
                  <span className="text-xs font-bold text-rose-800">Equivalent Length:</span>
                  <span className="text-lg font-mono font-bold text-rose-950">
                    {fabricMetersResult > 0 ? `${fabricMetersResult.toFixed(2)} meters` : '0.00 meters'}
                  </span>
                </div>

                {/* Estimate range for 1 kg */}
                <div className="text-[11px] text-slate-400 font-medium pt-1 border-t border-slate-100 space-y-1">
                  <p className="font-semibold text-slate-500">Garment Yield Estimates (for 1 kg of fabric):</p>
                  <div className="flex justify-between">
                    <span>Estimated Length Yield:</span>
                    <span className="font-bold text-slate-600">
                      {estimatedMetersPerKg.avg > 0 
                        ? `${estimatedMetersPerKg.min.toFixed(2)} - ${estimatedMetersPerKg.max.toFixed(2)} meters` 
                        : '-'}
                    </span>
                  </div>
                  <p className="text-[9px] text-slate-400 leading-tight">
                    * Typical conversion ranges from 2.8 - 3.2 meters per kg depending on the fabric&apos;s GSM and width.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB 5: PRODUCTION UNITS --- */}
        {activeSubTab === 'production' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cotton Bales */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Boxes className="h-4 w-4 text-purple-500" /> Cotton Bales &harr; Weight
                </h4>

                <div className="p-3 bg-purple-50/50 border border-purple-100 rounded-xl text-xs text-purple-800">
                  <p className="font-bold">Standard Standard Bale Conversion:</p>
                  <p className="mt-1">&bull; <strong>1 Bale of Raw Cotton ≈ 170 kg</strong> (Standard in Bangladesh &amp; India trading)</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Cotton Bales (Qty)</label>
                    <input
                      type="number"
                      value={baleVal}
                      onChange={(e) => handleBaleChange(e.target.value)}
                      className="w-full p-2.5 text-xs border border-slate-200 rounded-lg outline-none font-bold text-slate-700 focus:ring-1 focus:ring-purple-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Total Weight (kg)</label>
                    <input
                      type="number"
                      value={baleKgVal}
                      onChange={(e) => handleBaleKgChange(e.target.value)}
                      className="w-full p-2.5 text-xs border border-slate-200 rounded-lg outline-none font-bold text-slate-700 focus:ring-1 focus:ring-purple-500"
                    />
                  </div>
                </div>
              </div>

              {/* Fabric Rolls */}
              <div className="bg-white p-4 rounded-xl border border-slate-200/60 space-y-4">
                <h4 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Boxes className="h-4 w-4 text-purple-500" /> Fabric Rolls Estimator
                </h4>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-500">
                  <p className="font-semibold text-slate-700">Roll Length Rule of Thumb:</p>
                  <p className="mt-0.5">1 roll of fabric usually ranges from <strong>50 - 100 linear meters</strong> depending on fabric thickness, GSM, and finishing tension.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Number of Rolls</label>
                    <input
                      type="number"
                      value={rollVal}
                      onChange={(e) => handleRollChange(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Avg. Meters / Roll</label>
                    <input
                      type="number"
                      value={rollMeterAvg}
                      onChange={(e) => handleRollMeterAvgChange(e.target.value)}
                      className="w-full p-2 text-xs border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="p-3 bg-purple-50 border border-purple-100 rounded-xl flex justify-between items-center">
                  <span className="text-xs font-bold text-purple-800">Estimated Total Length:</span>
                  <span className="text-lg font-mono font-bold text-purple-950">
                    {calculatedRollMeters > 0 ? `${calculatedRollMeters.toFixed(1)} m` : '0.0 m'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolCard>
  );
};

export default TextileConversionChart;
