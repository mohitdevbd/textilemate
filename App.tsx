
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  LayoutGrid, 
  Layers, 
  Calculator, 
  TrendingUp, 
  ShieldCheck, 
  Settings,
  Menu,
  X,
  RefreshCw,
  PlusSquare,
  Weight,
  Minimize2,
  Activity,
  DollarSign,
  Shirt,
  BookOpen,
  ShoppingCart,
  Coins,
  Scissors,
  BarChart3,
  Maximize,
  Trash2,
  AlertCircle,
  Droplets,
  Cylinder,
  Leaf,
  Hash,
  Package,
  PieChart,
  CloudRain,
  Grid3X3,
  Target,
  Calendar,
  Timer,
  Percent,
  Zap,
  Ruler,
  TrendingDown,
  Boxes,
  Ship,
  Scale,
  FileText,
  Plane,
  MousePointer2,
  Waves,
  UserCheck,
  CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './src/lib/utils';
import { CategoryProvider } from './src/lib/CategoryContext';

// Import all calculators
import YarnCountConverter from './components/YarnCountConverter';
import ToolPreviewCard from './components/ToolPreviewCard';
import ResultantCountCalculator from './components/ResultantCountCalculator';
import GsmCalculator from './components/GsmCalculator';
import ConeMeasurement from './components/ConeMeasurement';
import CbmCalculator from './components/CbmCalculator';
import OrganicCertChecker from './components/OrganicCertChecker';
import HsCodeFinder from './components/HsCodeFinder';
import PriceConverter from './components/PriceConverter';
import FabricCostingCalculator from './components/FabricCostingCalculator';
import FabricConsumptionCalculator from './components/FabricConsumptionCalculator';
import GarmentCostingCalculator from './components/GarmentCostingCalculator';
import ShrinkageCalculator from './components/ShrinkageCalculator';
import ProductionCapacityCalculator from './components/ProductionCapacityCalculator';
import OrderValueCalculator from './components/OrderValueCalculator';
import FabricBookingCalculator from './components/FabricBookingCalculator';
import MarkerEfficiencyCalculator from './components/MarkerEfficiencyCalculator';
import CuttingWastageCalculator from './components/CuttingWastageCalculator';
import KnittingProductionCalculator from './components/KnittingProductionCalculator';
import DhuCalculator from './components/DhuCalculator';
import DyeingRecipeCalculator from './components/DyeingRecipeCalculator';
import SewingThreadCalculator from './components/SewingThreadCalculator';
import AqlCalculator from './components/AqlCalculator';
import YarnRequirementCalculator from './components/YarnRequirementCalculator';
import TpiCalculator from './components/TpiCalculator';
import YarnStrengthConverter from './components/YarnStrengthConverter';
import BlendRatioCalculator from './components/BlendRatioCalculator';
import MoistureRegainCalculator from './components/MoistureRegainCalculator';
import LoopLengthCalculator from './components/LoopLengthCalculator';
import WpiCpiCalculator from './components/WpiCpiCalculator';
import SmvCalculator from './components/SmvCalculator';
import TargetCalculator from './components/TargetCalculator';
import LeadTimeCalculator from './components/LeadTimeCalculator';
import WipCalculator from './components/WipCalculator';
import DowntimeCalculator from './components/DowntimeCalculator';
import EfficiencyCalculator from './components/EfficiencyCalculator';
import OeeCalculator from './components/OeeCalculator';
import YarnRealizationCalculator from './components/YarnRealizationCalculator';
import HankToKgConverter from './components/HankToKgConverter';
import RollLengthCalculator from './components/RollLengthCalculator';
import WidthLossCalculator from './components/WidthLossCalculator';
import MarginCalculator from './components/MarginCalculator';
import CartonCalculator from './components/CartonCalculator';
import MOQCalculator from './components/MOQCalculator';
import ExportCostSheet from './components/ExportCostSheet';
import BreakEvenCalculator from './components/BreakEvenCalculator';
import DutyTaxCalculator from './components/DutyTaxCalculator';
import ShipmentEtaCalculator from './components/ShipmentEtaCalculator';
import GsmAfterWash from './components/GsmAfterWash';
import KnittingNeedleCalculator from './components/KnittingNeedleCalculator';
import WaterConsumptionCalculator from './components/WaterConsumptionCalculator';
import WorkerOtCalculator from './components/WorkerOtCalculator';
import CommissionCalculator from './components/CommissionCalculator';
import CmCostCalculator from './components/CmCostCalculator';
import BankChargeCalculator from './components/BankChargeCalculator';
import PackingCostCalculator from './components/PackingCostCalculator';
import FabricStructureCalculator from './components/FabricStructureCalculator';
import ContainerStuffingCalculator from './components/ContainerStuffingCalculator';
import WovenYarnConsumption from './components/WovenYarnConsumption';
import TextileConversionChart from './components/TextileConversionChart';

const CATEGORIES = [
  { id: 'all', name: 'All Tools', icon: <LayoutGrid className="w-4 h-4" /> },
  { id: 'yarn', name: 'Yarn & Fiber', icon: <Layers className="w-4 h-4" /> },
  { id: 'fabric', name: 'Fabric & GSM', icon: <Calculator className="w-4 h-4" /> },
  { id: 'costing', name: 'Costing & Booking', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'production', name: 'Production', icon: <Settings className="w-4 h-4" /> },
  { id: 'compliance', name: 'Compliance', icon: <ShieldCheck className="w-4 h-4" /> },
];

const TOOLS = [
  { id: 'textile-conversion-chart', title: 'Textile Conversion Chart', category: 'fabric', component: <TextileConversionChart />, icon: <Ruler className="w-6 h-6 text-indigo-600" /> },
  { id: 'consumption', title: 'Fabric Consumption', category: 'production', component: <FabricConsumptionCalculator />, icon: <Scissors className="w-6 h-6" /> },
  { id: 'gsm-calc', title: 'GSM Calculator', category: 'fabric', component: <GsmCalculator />, icon: <Weight className="w-6 h-6" /> },
  { id: 'fabric-structure', title: 'Fabric Structure & Crimp', category: 'fabric', component: <FabricStructureCalculator />, icon: <Layers className="w-6 h-6" /> },
  { id: 'woven-consumption', title: 'Woven Fabric Consumption', category: 'fabric', component: <WovenYarnConsumption />, icon: <Layers className="w-6 h-6" /> },
  { id: 'yarn-converter', title: 'Yarn Count Converter', category: 'yarn', component: <YarnCountConverter />, icon: <RefreshCw className="w-6 h-6" /> },
  { id: 'sewing-thread', title: 'Sewing Thread Calc', category: 'production', component: <SewingThreadCalculator />, icon: <Layers className="w-6 h-6" /> },
  { id: 'line-eff', title: 'Line Efficiency', category: 'production', component: <EfficiencyCalculator />, icon: <Percent className="w-6 h-6" /> },
  { id: 'smv-calc', title: 'SMV / SAM Calc', category: 'production', component: <SmvCalculator />, icon: <Target className="w-6 h-6" /> },
  { id: 'aql-calc', title: 'AQL Calculator', category: 'compliance', component: <AqlCalculator />, icon: <ShieldCheck className="w-6 h-6" /> },
  { id: 'margin-calc', title: 'Margin/Profit Calc', category: 'costing', component: <MarginCalculator />, icon: <DollarSign className="w-6 h-6" /> },
  { id: 'cm-cost', title: 'CM Cost Calc', category: 'costing', component: <CmCostCalculator />, icon: <DollarSign className="w-6 h-6" /> },
  { id: 'export-cost', title: 'Export Cost Sheet', category: 'costing', component: <ExportCostSheet />, icon: <Ship className="w-6 h-6" /> },
  { id: 'moq-calc', title: 'MOQ Calculator', category: 'costing', component: <MOQCalculator />, icon: <ShoppingCart className="w-6 h-6" /> },
  { id: 'knitting-prod', title: 'Knitting Production', category: 'fabric', component: <KnittingProductionCalculator />, icon: <Activity className="w-6 h-6" /> },
  { id: 'yarn-req', title: 'Yarn Requirement', category: 'yarn', component: <YarnRequirementCalculator />, icon: <Package className="w-6 h-6" /> },
  { id: 'dyeing-recipe', title: 'Dyeing Recipe', category: 'production', component: <DyeingRecipeCalculator />, icon: <Droplets className="w-6 h-6" /> },
  { id: 'dhu-calc', title: 'DHU Calculator', category: 'production', component: <DhuCalculator />, icon: <AlertCircle className="w-6 h-6" /> },
  { id: 'shrinkage', title: 'Shrinkage Calculator', category: 'fabric', component: <ShrinkageCalculator />, icon: <Minimize2 className="w-6 h-6" /> },
  { id: 'fabric-booking', title: 'Fabric Booking', category: 'costing', component: <FabricBookingCalculator />, icon: <BookOpen className="w-6 h-6" /> },
  { id: 'garment-costing', title: 'Garment Costing', category: 'costing', component: <GarmentCostingCalculator />, icon: <Shirt className="w-6 h-6" /> },
  { id: 'fabric-costing', title: 'Fabric Costing', category: 'costing', component: <FabricCostingCalculator />, icon: <DollarSign className="w-6 h-6" /> },
  { id: 'order-value', title: 'Order Value', category: 'costing', component: <OrderValueCalculator />, icon: <ShoppingCart className="w-6 h-6" /> },
  { id: 'resultant-count', title: 'Resultant Count', category: 'yarn', component: <ResultantCountCalculator />, icon: <PlusSquare className="w-6 h-6" /> },
  { id: 'capacity', title: 'Production Capacity', category: 'production', component: <ProductionCapacityCalculator />, icon: <BarChart3 className="w-6 h-6" /> },
  { id: 'marker-eff', title: 'Marker Efficiency', category: 'production', component: <MarkerEfficiencyCalculator />, icon: <Maximize className="w-6 h-6" /> },
  { id: 'cutting-wastage', title: 'Cutting Wastage', category: 'production', component: <CuttingWastageCalculator />, icon: <Trash2 className="w-6 h-6" /> },
  { id: 'price-converter', title: 'Price Converter', category: 'costing', component: <PriceConverter />, icon: <Coins className="w-6 h-6" /> },
  { id: 'gsm-after-wash', title: 'GSM After Wash', category: 'fabric', component: <GsmAfterWash />, icon: <Droplets className="w-6 h-6" /> },
  { id: 'tpi-calc', title: 'TPI Calculator', category: 'yarn', component: <TpiCalculator />, icon: <Hash className="w-6 h-6" /> },
  { id: 'yarn-strength', title: 'Yarn Strength', category: 'yarn', component: <YarnStrengthConverter />, icon: <Activity className="w-6 h-6" /> },
  { id: 'blend-ratio', title: 'Blend Ratio Calc', category: 'yarn', component: <BlendRatioCalculator />, icon: <PieChart className="w-6 h-6" /> },
  { id: 'moisture-regain', title: 'Moisture Regain', category: 'yarn', component: <MoistureRegainCalculator />, icon: <CloudRain className="w-6 h-6" /> },
  { id: 'yarn-realization', title: 'Yarn Realization', category: 'yarn', component: <YarnRealizationCalculator />, icon: <Leaf className="w-6 h-6" /> },
  { id: 'hank-kg', title: 'Hank to KG', category: 'yarn', component: <HankToKgConverter />, icon: <RefreshCw className="w-6 h-6" /> },
  { id: 'cone-meas', title: 'Cone Measurement', category: 'yarn', component: <ConeMeasurement />, icon: <Cylinder className="w-6 h-6" /> },
  { id: 'loop-length', title: 'Loop Length Calc', category: 'fabric', component: <LoopLengthCalculator />, icon: <Scissors className="w-6 h-6" /> },
  { id: 'wpi-cpi', title: 'WPI / CPI Calc', category: 'fabric', component: <WpiCpiCalculator />, icon: <Grid3X3 className="w-6 h-6" /> },
  { id: 'roll-length', title: 'Roll Length Calc', category: 'fabric', component: <RollLengthCalculator />, icon: <Ruler className="w-6 h-6" /> },
  { id: 'width-loss', title: 'Width Loss Calc', category: 'fabric', component: <WidthLossCalculator />, icon: <TrendingDown className="w-6 h-6" /> },
  { id: 'knitting-needle', title: 'Knitting Needle', category: 'fabric', component: <KnittingNeedleCalculator />, icon: <MousePointer2 className="w-6 h-6" /> },
  { id: 'daily-target', title: 'Daily Target', category: 'production', component: <TargetCalculator />, icon: <Target className="w-6 h-6" /> },
  { id: 'lead-time', title: 'Lead Time Tool', category: 'production', component: <LeadTimeCalculator />, icon: <Calendar className="w-6 h-6" /> },
  { id: 'wip-calc', title: 'WIP Tracker', category: 'production', component: <WipCalculator />, icon: <Layers className="w-6 h-6" /> },
  { id: 'downtime-cost', title: 'Downtime Cost', category: 'production', component: <DowntimeCalculator />, icon: <Timer className="w-6 h-6" /> },
  { id: 'oee-calc', title: 'OEE Calculator', category: 'production', component: <OeeCalculator />, icon: <Zap className="w-6 h-6" /> },
  { id: 'water-cons', title: 'Water Consumption', category: 'production', component: <WaterConsumptionCalculator />, icon: <Waves className="w-6 h-6" /> },
  { id: 'organic-cert', title: 'Organic Cert Checker', category: 'compliance', component: <OrganicCertChecker />, icon: <Leaf className="w-6 h-6" /> },
  { id: 'hs-code', title: 'HS Code Finder', category: 'compliance', component: <HsCodeFinder />, icon: <Hash className="w-6 h-6" /> },
  { id: 'cbm-calc', title: 'CBM Calculator', category: 'compliance', component: <CbmCalculator />, icon: <Package className="w-6 h-6" /> },
  { id: 'container-stuffing', title: 'Container Stuffing', category: 'compliance', component: <ContainerStuffingCalculator />, icon: <Ship className="w-6 h-6" /> },
  { id: 'carton-loading', title: 'Carton Loading', category: 'compliance', component: <CartonCalculator />, icon: <Boxes className="w-6 h-6" /> },
  { id: 'duty-tax', title: 'Duty & Tax Calc', category: 'compliance', component: <DutyTaxCalculator />, icon: <FileText className="w-6 h-6" /> },
  { id: 'shipment-eta', title: 'Shipment ETA', category: 'compliance', component: <ShipmentEtaCalculator />, icon: <Plane className="w-6 h-6" /> },
  { id: 'worker-ot', title: 'Worker OT Calc', category: 'compliance', component: <WorkerOtCalculator />, icon: <UserCheck className="w-6 h-6" /> },
  { id: 'break-even', title: 'Break-Even Calc', category: 'costing', component: <BreakEvenCalculator />, icon: <Scale className="w-6 h-6" /> },
  { id: 'bank-charges', title: 'Bank/LC Charges', category: 'costing', component: <BankChargeCalculator />, icon: <CreditCard className="w-6 h-6" /> },
  { id: 'packing-cost', title: 'Packing Cost', category: 'costing', component: <PackingCostCalculator />, icon: <Package className="w-6 h-6" /> },
  { id: 'commission-calc', title: 'Commission Calc', category: 'costing', component: <CommissionCalculator />, icon: <TrendingUp className="w-6 h-6" /> },
];

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);

  const handleHomeClick = () => {
    setSelectedToolId(null);
    setActiveCategory('all');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToolsClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setSelectedToolId(null);
    setActiveCategory('all');
    setIsMenuOpen(false);
    setTimeout(() => {
      document.getElementById('tools-grid')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const filteredTools = useMemo(() => {
    return TOOLS.filter(tool => {
      const matchesSearch = tool.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const selectedTool = useMemo(() => {
    return TOOLS.find(t => t.id === selectedToolId);
  }, [selectedToolId]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-500/30 selection:text-blue-900">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-[60%] bg-blue-500/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-500/5 blur-[140px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={handleHomeClick}>
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Calculator className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-slate-900">
                TextileMate <span className="text-blue-600">BD</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={handleHomeClick} className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Home</button>
              <button onClick={handleToolsClick} className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Tools</button>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">About</a>
              <button className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-full hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                Join Community
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-8 flex flex-col gap-6">
                <button onClick={handleHomeClick} className="text-lg font-medium text-slate-700 text-left">Home</button>
                <button onClick={handleToolsClick} className="text-lg font-medium text-slate-700 text-left">Tools</button>
                <a href="#" className="text-lg font-medium text-slate-700">About</a>
                <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20">
                  Join Community
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <AnimatePresence mode="wait">
        {!selectedToolId ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <section className="relative pt-32 pb-24 overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-[0.2em] mb-10 border border-blue-100 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    The Ultimate Textile Toolkit
                  </div>
                  <h1 className="text-7xl md:text-[8rem] font-bold font-display tracking-tighter mb-10 leading-[0.85] text-slate-900">
                    Precision for <br />
                    <span className="text-blue-600">Textile Pros</span>
                  </h1>
                  <p className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-500 mb-16 leading-relaxed font-light tracking-tight">
                    Streamline your textile operations with our suite of 20+ specialized calculators. 
                    From yarn conversion to garment costing, we&apos;ve got you covered.
                  </p>

                  {/* Search Bar */}
                  <div className="max-w-3xl mx-auto relative group">
                    <div className="absolute -inset-1 bg-blue-500 rounded-[2.5rem] opacity-5 blur-xl group-focus-within:opacity-10 transition-opacity" />
                    <div className="relative">
                      <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                        <Search className="w-6 h-6" />
                      </div>
                      <input 
                        type="text"
                        placeholder="Search for a tool (e.g. GSM, Costing, Yarn...)"
                        className="w-full pl-20 pr-8 py-8 bg-white rounded-[2.5rem] border border-slate-200 shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all text-2xl placeholder:text-slate-300"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Categories */}
            <section id="tools-grid" className="sticky top-20 z-40 bg-white/80 backdrop-blur-2xl border-b border-slate-200 py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2 sm:pb-0">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={cn(
                        "flex items-center gap-3 px-8 py-3.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all border",
                        activeCategory === cat.id 
                          ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20 scale-105" 
                          : "bg-white text-slate-500 border-slate-200 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50"
                      )}
                    >
                      {cat.icon}
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Tools Grid */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-bold font-display tracking-tight text-slate-900">
                  {activeCategory === 'all' ? 'All Tools' : CATEGORIES.find(c => c.id === activeCategory)?.name}
                  <span className="ml-4 text-sm font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                    {filteredTools.length}
                  </span>
                </h2>
              </div>

              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                <AnimatePresence mode="popLayout">
                  {filteredTools.map((tool) => (
                    <ToolPreviewCard
                      key={tool.id}
                      title={tool.title}
                      description={`Professional tool for ${tool.title.toLowerCase()} in the textile industry.`}
                      category={CATEGORIES.find(c => c.id === tool.category)?.name || ''}
                      icon={tool.icon}
                      onClick={() => setSelectedToolId(tool.id)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredTools.length === 0 && (
                <div className="text-center py-32">
                  <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8 border border-slate-200">
                    <Search className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">No tools found</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search or category filters to find what you&apos;re looking for.</p>
                </div>
              )}
            </main>
          </motion.div>
        ) : (
          <motion.div
            key="tool"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
          >
            <button 
              onClick={() => setSelectedToolId(null)}
              className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold mb-12 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                <X className="w-4 h-4" />
              </div>
              Back to all tools
            </button>
            
            <CategoryProvider category={CATEGORIES.find(c => c.id === selectedTool?.category)?.name}>
              {selectedTool?.component}
            </CategoryProvider>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-900 py-16 relative overflow-hidden border-t border-slate-800/80">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-slate-800">
            <div className="max-w-lg">
              <div className="flex items-center gap-3 mb-4 group cursor-pointer" onClick={() => setSelectedToolId(null)}>
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
                  <Calculator className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold font-display tracking-tight text-white">
                  TextileMate <span className="text-blue-400">BD</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                The most comprehensive suite of tools for textile professionals. 
                Built for precision, speed, and industry-standard calculations.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-mono text-slate-400 bg-slate-800/30 p-4 rounded-xl border border-slate-800/50">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span>Yarn System Engine</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Fabric Structure</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                <span>Logistics & Yields</span>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p className="font-light">
              &copy; {new Date().getFullYear()} TextileMate BD. All rights reserved.
            </p>
            <p className="font-light hover:text-slate-400 transition-colors cursor-default">
              Precision textile metrics assistant
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
