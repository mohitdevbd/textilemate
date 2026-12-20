import React, { useState, useMemo } from 'react';
import { Hash, Search, Copy, Check, Filter, Sparkles, HelpCircle } from 'lucide-react';
import ToolCard from './ToolCard';
import { HS_CODES } from '../constants';

const SEARCH_CATEGORIES = [
  "All",
  "Yarns & Fibers",
  "Woven Fabrics",
  "Knitted Fabrics",
  "Knitted Apparel",
  "Woven Apparel",
  "Home Textiles",
  "Special & Industrial"
];

const FIBERS = [
  "Cotton",
  "Polyester/Synthetic",
  "Viscose/Artificial",
  "Spandex/Elastomeric",
  "Wool",
  "Linen",
  "Silk",
  "Nylon/Polyamide"
];

const HsCodeFinder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'search' | 'blend'>('search');
  
  // Tab 1: Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Tab 2: Blend Classifier State
  const [productType, setProductType] = useState<'yarn' | 'woven' | 'knitted'>('yarn');
  const [fiber1, setFiber1] = useState('Cotton');
  const [pct1, setPct1] = useState('98');
  const [fiber2, setFiber2] = useState('Viscose/Artificial');
  const [pct2, setPct2] = useState('2');
  const [isCombed, setIsCombed] = useState(true);
  const [isFilament, setIsFilament] = useState(false);
  const [weightGsm, setWeightGsm] = useState('160');

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1500);
    }).catch(err => {
      console.error('Failed to copy code: ', err);
    });
  };

  const filteredCodes = useMemo(() => {
    return HS_CODES.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const normSearch = searchTerm.toLowerCase().trim();
      if (!normSearch) return matchesCategory;

      const searchWords = normSearch.split(/\s+/);
      const matchesSearch = searchWords.every(word => 
        item.name.toLowerCase().includes(word) || 
        item.code.includes(word) ||
        (item.category && item.category.toLowerCase().includes(word))
      );
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  // Dynamic Blend Classification Engine
  const blendAnalysis = useMemo(() => {
    const p1 = parseFloat(pct1);
    const p2 = parseFloat(pct2);
    if (isNaN(p1) || p1 <= 0) return null;

    const total = p1 + (isNaN(p2) ? 0 : p2);
    
    // Normalize percentages
    const pctCotton = (fiber1 === 'Cotton' ? p1 : (fiber2 === 'Cotton' ? p2 : 0));
    const pctPolyester = (fiber1 === 'Polyester/Synthetic' ? p1 : (fiber2 === 'Polyester/Synthetic' ? p2 : 0));
    const pctViscose = (fiber1 === 'Viscose/Artificial' ? p1 : (fiber2 === 'Viscose/Artificial' ? p2 : 0));
    const pctSpandex = (fiber1 === 'Spandex/Elastomeric' ? p1 : (fiber2 === 'Spandex/Elastomeric' ? p2 : 0));
    const pctWool = (fiber1 === 'Wool' ? p1 : (fiber2 === 'Wool' ? p2 : 0));

    // Determine main fiber
    let mainFiber = fiber1;
    let secondaryFiber = fiber2;
    if (p2 > p1) {
      mainFiber = fiber2;
      secondaryFiber = fiber1;
    }

    const normCotton = Math.round((pctCotton / total) * 100);
    const normPolyester = Math.round((pctPolyester / total) * 100);
    const normViscose = Math.round((pctViscose / total) * 100);
    const normSpandex = Math.round((pctSpandex / total) * 100);
    const normWool = Math.round((pctWool / total) * 100);

    let code = "";
    let heading = "";
    let explanation = "";
    let details = "";

    if (productType === 'yarn') {
      if (mainFiber === 'Cotton') {
        if (normCotton >= 85) {
          heading = "Heading 52.05";
          if (isCombed) {
            code = "5205.22";
            details = "Cotton Yarn, combed, >=85% cotton (Single, 14-43 Ne standard count)";
          } else {
            code = "5205.12";
            details = "Cotton Yarn, uncombed, >=85% cotton (Single, 14-43 Ne standard count)";
          }
          explanation = `Under WCO rules, yarn with 85% or more by weight of Cotton belongs to Heading 52.05. Your blend has ${normCotton}% Cotton. Since it is combed, it maps to the high-demand customs subheading 5205.22. This matches your exact blend (e.g., 98% Cotton 2% Viscose, 98% Cotton 2% Spandex)!`;
        } else {
          heading = "Heading 52.06";
          code = "5206.22";
          details = "Cotton Yarn, combed, <85% cotton, mixed with man-made fibers";
          explanation = `Since Cotton is the predominant fiber but constitutes less than 85% of the total weight (${normCotton}%), it is classified under Heading 52.06 (Cotton yarn mixed mainly with man-made fibers).`;
        }
      } else if (mainFiber === 'Polyester/Synthetic') {
        if (isFilament) {
          heading = "Heading 54.02";
          code = "5402.33";
          details = "Polyester Textured Filament Yarn";
          explanation = `Since the main component is Polyester/Synthetic Filament, it falls under Chapter 54 (Man-made Filaments), heading 54.02.`;
        } else {
          if (secondaryFiber === 'Cotton') {
            heading = "Heading 55.09";
            code = "5509.53";
            details = "Polyester Staple Yarn mixed with Cotton (T/C Blend)";
            explanation = `Polyester staple fiber yarn blended predominantly with cotton (T/C, such as 65% Poly 35% Cotton) is classified in Heading 55.09, subheading 5509.53.`;
          } else {
            heading = "Heading 55.09";
            code = "5509.21";
            details = "Polyester Staple Yarn (>=85% polyester)";
            explanation = `Since Polyester staple is 85% or more of the blend, it is classified under Heading 55.09, subheading 5509.21.`;
          }
        }
      } else if (mainFiber === 'Viscose/Artificial') {
        heading = "Heading 55.10";
        code = "5510.11";
        details = "Yarn of Artificial Staple Fibers (Viscose, Modal, Rayon)";
        explanation = `Since Viscose/Rayon staple fiber is the predominant component, it is classified under Chapter 55, heading 55.10, subheading 5510.11.`;
      } else if (mainFiber === 'Wool') {
        heading = isCombed ? "Heading 51.07" : "Heading 51.06";
        code = isCombed ? "5107.10" : "5106.10";
        details = isCombed ? "Combed Wool Yarn" : "Carded Wool Yarn";
        explanation = `Since Wool is the predominant component, it falls under Chapter 51, heading 51.07 (combed) or 51.06 (carded).`;
      } else {
        heading = "Heading 54.02";
        code = "5402.44";
        details = "Elastomeric Spandex Single Filament Yarn";
        explanation = `High elastomeric Spandex single filament yarns are classified under heading 54.02, subheading 5402.44.`;
      }
    } else if (productType === 'woven') {
      const gsmVal = parseFloat(weightGsm) || 150;
      if (mainFiber === 'Cotton') {
        if (normCotton >= 85) {
          if (gsmVal <= 200) {
            heading = "Heading 52.08";
            code = "5208.32";
            details = "Woven Cotton Fabric, dyed, <= 200 gsm";
          } else {
            heading = "Heading 52.09";
            code = "5209.42";
            details = "Woven Cotton Fabric (Denim/Heavy Twill), > 200 gsm";
          }
          explanation = `Because Cotton is the predominant fiber and constitutes 85% or more of the blend (${normCotton}%), it belongs to Heading 52.08 (for lightweight fabrics <= 200 gsm) or 52.09 (for heavy fabrics like denim > 200 gsm).`;
        } else {
          if (gsmVal <= 200) {
            heading = "Heading 52.10";
            code = "5210.31";
            details = "Woven Cotton Fabric mixed with man-made fibers, <= 200 gsm";
          } else {
            heading = "Heading 52.11";
            code = "5211.42";
            details = "Woven Cotton Fabric mixed with man-made fibers, > 200 gsm (Denim blends)";
          }
          explanation = `Because Cotton is predominant but less than 85% of total blend weight (${normCotton}%), mixed with synthetic/artificial fibers, it belongs to Heading 52.10 (<= 200 gsm) or 52.11 (> 200 gsm).`;
        }
      } else if (mainFiber === 'Polyester/Synthetic') {
        if (normPolyester >= 85) {
          heading = "Heading 55.12";
          code = "5512.11";
          details = "Woven Fabric of Polyester Staple Fibers (>=85% synthetic)";
          explanation = `Since Polyester staple is 85% or more of the weight, it falls under Chapter 55, heading 55.12.`;
        } else {
          if (gsmVal <= 170) {
            heading = "Heading 55.13";
            code = "5513.21";
            details = "Polyester-Cotton Woven Fabric, <= 170 gsm (T/C blend)";
          } else {
            heading = "Heading 55.14";
            code = "5514.21";
            details = "Polyester-Cotton Woven Fabric, > 170 gsm (Heavy T/C blend)";
          }
          explanation = `Since Polyester staple is predominant but less than 85%, blended with Cotton, it is classified under Heading 55.13 (<= 170 gsm) or 55.14 (> 170 gsm).`;
        }
      } else {
        heading = "Heading 55.16";
        code = "5516.12";
        details = "Woven Fabric of Artificial Staple Fibers (Viscose, Modal)";
        explanation = `Since Viscose/Rayon is the predominant fiber, it is classified under artificial staple fabric rules of Heading 55.16.`;
      }
    } else {
      // Knitted Fabric
      if (normSpandex >= 5) {
        heading = "Heading 60.04";
        code = "6004.10";
        details = "Knitted Fabric containing >=5% elastomeric yarn (width > 30cm)";
        explanation = `Under standard Customs rules, any knitted fabric containing 5% or more by weight of elastomeric (Spandex/Elastane) yarn must be classified under Heading 60.04. This applies even if it is 95% Cotton and 5% Spandex!`;
      } else {
        if (mainFiber === 'Cotton') {
          heading = "Heading 60.06";
          code = "6006.22";
          details = "Knitted Cotton Fabric, dyed";
          explanation = `Since it is a knitted fabric with Cotton as the predominant fiber and contains less than 5% elastomeric yarn, it is classified under Heading 60.06, subheading 6006.22 (for dyed cotton knit fabric).`;
        } else if (mainFiber === 'Polyester/Synthetic') {
          heading = "Heading 60.06";
          code = "6006.32";
          details = "Knitted Synthetic Fabric, dyed";
          explanation = `Since it is a knitted fabric with Synthetic fiber predominant, it is classified under Heading 60.06, subheading 6006.32.`;
        } else {
          heading = "Heading 60.06";
          code = "6006.42";
          details = "Knitted Artificial (Viscose) Fabric, dyed";
          explanation = `Since Viscose is predominant, it is classified under Heading 60.06, subheading 6006.42.`;
        }
      }
    }

    return { code, heading, explanation, details, normCotton, normPolyester, normViscose, normSpandex, normWool, total };
  }, [productType, fiber1, pct1, fiber2, pct2, isCombed, weightGsm, isFilament]);

  return (
    <ToolCard
      title="Textile HS Code Finder"
      icon={<Hash className="h-6 w-6 text-teal-600" />}
      helpContent={
        <div className="text-sm text-slate-600 space-y-3">
          <p className="font-semibold text-slate-800">About Harmonized System (HS) Codes:</p>
          <p>
            The **Harmonized System** is a standardized numerical method of classifying traded products.
            In international trade and customs clearance, accurate HS classification is crucial to calculate tariff duties, check compliance rules, and prepare shipping bills.
          </p>
          <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-lg text-xs space-y-1.5 text-amber-800">
            <p className="font-bold">Textile Chapters Quick Guide:</p>
            <ul className="list-disc list-inside space-y-0.5">
              <li><strong>Chap 50-55:</strong> Raw Fibers, Yarns, Filament & Woven Fabrics</li>
              <li><strong>Chap 56:</strong> Nonwovens, Felts, Wadding & Special Ropes</li>
              <li><strong>Chap 57-59:</strong> Carpets, Pile Fabrics, Coated & Technical Textiles</li>
              <li><strong>Chap 60:</strong> Knitted or Crocheted Fabrics</li>
              <li><strong>Chap 61:</strong> Knitted Apparel (Garments/Hosiery)</li>
              <li><strong>Chap 62:</strong> Woven Apparel (Garments, Shirts, Pants, Suits)</li>
              <li><strong>Chap 63:</strong> Made-up articles, Bed Sheets, Towels, Home Textiles</li>
            </ul>
          </div>
          <p className="text-xs text-slate-400">
            * Note: These are 6-digit international subheadings. Individual countries may append additional digits (8 to 10 digits) for national tariff sub-specifications. Always verify with custom brokers for absolute precision.
          </p>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Tab Controls */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('search')}
            className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'search'
                ? 'bg-white text-teal-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Search HS Database
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('blend')}
            className={`py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
              activeTab === 'blend'
                ? 'bg-white text-teal-700 shadow-sm'
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" /> Blend Classifier
          </button>
        </div>

        {activeTab === 'search' ? (
          <div className="space-y-4">
            {/* Search input with integrated icon */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl bg-white text-sm outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Search by material, yarn blend, garment... (e.g. Denim, Cotton Yarn, 6109)"
              />
            </div>

            {/* Category Horizontal Scrolling Filters */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <Filter className="h-3 w-3" /> Filter by Category
              </div>
              <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-slate-200">
                {SEARCH_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap transition-all border ${
                      selectedCategory === cat
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200/60 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic header summary */}
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-100 pb-1.5">
              <span>Search Results:</span>
              <span className="font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                {filteredCodes.length} {filteredCodes.length === 1 ? 'item' : 'items'} found
              </span>
            </div>

            {/* List of HS Codes */}
            <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1 scrollbar-thin">
              {filteredCodes.length > 0 ? (
                filteredCodes.map((item) => (
                  <div 
                    key={item.code} 
                    className="group flex justify-between items-center bg-white hover:bg-slate-50/50 p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 transition-all shadow-sm"
                  >
                    <div className="flex flex-col space-y-0.5 max-w-[70%]">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        {item.category || "General"}
                      </span>
                      <span className="text-xs font-semibold text-slate-700 leading-tight">
                        {item.name}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100">
                        {item.code}
                      </span>
                      <button
                        onClick={() => handleCopy(item.code)}
                        className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                        title="Copy HS Code"
                      >
                        {copiedCode === item.code ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 group-hover:text-slate-600 transition-colors" />
                        )}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <p className="text-sm font-semibold text-slate-400">No matching HS codes found.</p>
                  <p className="text-xs text-slate-400 mt-1">Try refining your search keyword or selecting &quot;All&quot; categories.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* BLEND CLASSIFIER TAB */
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-teal-50 to-indigo-50/50 p-3.5 rounded-xl border border-teal-100/50 space-y-3">
              <span className="text-xs font-bold text-teal-800 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Smart Composition Engine
              </span>
              
              {/* Product Type Picker */}
              <div className="grid grid-cols-3 gap-2">
                {(['yarn', 'woven', 'knitted'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProductType(type)}
                    className={`py-1.5 text-xs font-bold rounded-lg border uppercase transition-all ${
                      productType === type
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Composition Inputs */}
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Enter Blend Components</span>
                
                {/* Fiber 1 */}
                <div className="grid grid-cols-3 gap-2 items-center">
                  <select
                    value={fiber1}
                    onChange={(e) => setFiber1(e.target.value)}
                    className="col-span-2 px-2 py-1.5 border border-slate-200 rounded-lg text-xs outline-none bg-white focus:ring-1 focus:ring-teal-500"
                  >
                    {FIBERS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <div className="relative">
                    <input
                      type="number"
                      value={pct1}
                      onChange={(e) => setPct1(e.target.value)}
                      className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs text-right outline-none bg-white focus:ring-1 focus:ring-teal-500 font-bold"
                      placeholder="98"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] font-bold text-slate-400">%</span>
                  </div>
                </div>

                {/* Fiber 2 */}
                <div className="grid grid-cols-3 gap-2 items-center">
                  <select
                    value={fiber2}
                    onChange={(e) => setFiber2(e.target.value)}
                    className="col-span-2 px-2 py-1.5 border border-slate-200 rounded-lg text-xs outline-none bg-white focus:ring-1 focus:ring-teal-500"
                  >
                    {FIBERS.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <div className="relative">
                    <input
                      type="number"
                      value={pct2}
                      onChange={(e) => setPct2(e.target.value)}
                      className="w-full px-2 py-1.5 border border-slate-200 rounded-lg text-xs text-right outline-none bg-white focus:ring-1 focus:ring-teal-500 font-bold"
                      placeholder="2"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] font-bold text-slate-400">%</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Contextual specs */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100/60">
                {productType === 'yarn' && (
                  <>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        id="isCombed"
                        checked={isCombed}
                        onChange={(e) => setIsCombed(e.target.checked)}
                        className="rounded text-teal-600 focus:ring-teal-500 h-3.5 w-3.5"
                      />
                      <label htmlFor="isCombed" className="text-xs text-slate-600 font-medium">Combed Yarn</label>
                    </div>
                    {fiber1.includes('Polyester') && (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="checkbox"
                          id="isFilament"
                          checked={isFilament}
                          onChange={(e) => setIsFilament(e.target.checked)}
                          className="rounded text-teal-600 focus:ring-teal-500 h-3.5 w-3.5"
                        />
                        <label htmlFor="isFilament" className="text-xs text-slate-600 font-medium">Filament Yarn</label>
                      </div>
                    )}
                  </>
                )}

                {productType === 'woven' && (
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 block uppercase">Fabric Weight (GSM)</label>
                    <input
                      type="number"
                      value={weightGsm}
                      onChange={(e) => setWeightGsm(e.target.value)}
                      className="w-24 px-2 py-1 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Results Output Panel */}
            {blendAnalysis ? (
              <div className="bg-white border border-teal-100 rounded-xl p-4 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider block">
                      Recommended HS Classification
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {blendAnalysis.details}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-mono font-bold text-teal-800 bg-teal-50 border border-teal-200/60 px-3 py-1.5 rounded-xl">
                      {blendAnalysis.code}
                    </span>
                    <button
                      onClick={() => handleCopy(blendAnalysis.code)}
                      className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                      title="Copy Suggested HS Code"
                    >
                      {copiedCode === blendAnalysis.code ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Subtext explanation block */}
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg space-y-2">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                    <HelpCircle className="h-3.5 w-3.5 text-teal-600" /> Classification Reasoning:
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {blendAnalysis.explanation}
                  </p>
                </div>

                {/* Quick percentages recap */}
                <div className="flex gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span>Blend Breakdown:</span>
                  <span className="text-slate-600">
                    {blendAnalysis.normCotton}% Cotton / {blendAnalysis.normViscose}% Viscose / {blendAnalysis.normPolyester}% Poly / {blendAnalysis.normSpandex}% Spandex
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 text-center py-2">Please select valid blend components to see suggested HS classification.</p>
            )}
          </div>
        )}
      </div>
    </ToolCard>
  );
};

export default HsCodeFinder;
