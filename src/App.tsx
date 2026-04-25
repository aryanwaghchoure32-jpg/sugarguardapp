import { useState, useCallback, useEffect } from 'react';
import { ScanHistoryItem, ProductInfo } from './types';
import { scanBarcode } from './api/openfoodfacts';
import { getWHODailyLimitInfo } from './utils/sugarAnalyzer';
import BarcodeScanner from './components/BarcodeScanner';
import ProductResult from './components/ProductResult';
import History from './components/History';
import ManualEntry from './components/ManualEntry';
import DemoProducts from './components/DemoProducts';
import CustomCalculator from './components/CustomCalculator';
import {
  Scan,
  Search,
  Clock,
  Home as HomeIcon,
  Droplets,
  ShieldCheck,
  ChevronRight,
  BookOpen,
  Sparkles,
  HeartPulse,
  AlertTriangle,
  Moon,
  Sun,
  BarChart3,
  Lightbulb,
  Zap,
  TrendingUp,
} from 'lucide-react';

type Tab = 'home' | 'scan' | 'history' | 'learn';

const STORAGE_KEY = 'sugarguard_history';
const DARK_MODE_KEY = 'sugarguard_dark';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isScanning, setIsScanning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<ProductInfo | null>(null);
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setHistory(JSON.parse(saved));
      const dark = localStorage.getItem(DARK_MODE_KEY);
      if (dark === 'true') setDarkMode(true);
    } catch {}
  }, []);

  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }
  }, [history]);

  useEffect(() => {
    localStorage.setItem(DARK_MODE_KEY, String(darkMode));
  }, [darkMode]);

  const handleScan = useCallback(async (barcode: string) => {
    setIsLoading(true);
    setIsScanning(false);
    try {
      const product = await scanBarcode(barcode);
      setCurrentProduct(product);
      const historyItem: ScanHistoryItem = {
        barcode: product.barcode,
        name: product.name,
        brand: product.brand,
        imageUrl: product.imageUrl,
        category: product.analysis.category as any,
        totalTablespoons: product.nutrition.totalSugarsTablespoons,
        totalGrams: product.nutrition.totalSugarsGrams,
        timestamp: Date.now(),
        found: product.found,
      };
      setHistory((prev) => {
        const filtered = prev.filter((h) => h.barcode !== barcode);
        return [historyItem, ...filtered].slice(0, 50);
      });
    } catch (error) {
      console.error('Scan error:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDemoSelect = useCallback((product: ProductInfo) => {
    setCurrentProduct(product);
    const historyItem: ScanHistoryItem = {
      barcode: `demo-${product.name}`,
      name: product.name,
      brand: product.brand,
      imageUrl: product.imageUrl,
      category: product.analysis.category as any,
      totalTablespoons: product.nutrition.totalSugarsTablespoons,
      totalGrams: product.nutrition.totalSugarsGrams,
      timestamp: Date.now(),
      found: true,
    };
    setHistory((prev) => {
      const filtered = prev.filter((h) => h.name !== product.name);
      return [historyItem, ...filtered].slice(0, 50);
    });
  }, []);

  const handleHistorySelect = useCallback(async (item: ScanHistoryItem) => {
    setIsLoading(true);
    try {
      if (!item.barcode.startsWith('demo-')) {
        const product = await scanBarcode(item.barcode);
        setCurrentProduct(product);
      }
    } catch {} finally {
      setIsLoading(false);
    }
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const whoInfo = getWHODailyLimitInfo();
  const stats = {
    total: history.length,
    safe: history.filter(h => h.category === 'safe').length,
    moderate: history.filter(h => h.category === 'moderate').length,
    harmful: history.filter(h => h.category === 'harmful').length,
  };

  if (currentProduct) {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <ProductResult product={currentProduct} onBack={() => setCurrentProduct(null)} />
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-[#0a0a0f] text-white' : 'bg-[#fafafb] text-zinc-900'
    }`}>
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className={`absolute inset-0 ${darkMode ? 'opacity-[0.03]' : 'opacity-[0.04]'}`} style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${darkMode ? 'white' : 'black'} 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-fuchsia-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b backdrop-blur-2xl" style={{
        backgroundColor: darkMode ? 'rgba(10,10,15,0.8)' : 'rgba(250,250,251,0.8)',
        borderColor: darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'
      }}>
        <div className="max-w-6xl mx-auto px-4 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-fuchsia-600 blur-xl opacity-40 rounded-2xl" />
              <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
                <ShieldCheck className="w-5.5 h-5.5 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <h1 className="text-[20px] font-bold tracking-tight leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Sugar<span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">Guard</span>
              </h1>
              <p className="text-[11px] text-zinc-500 font-medium -mt-0.5">Scan • Analyze • Protect</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className={`hidden md:flex items-center gap-2.5 pl-3 pr-3.5 h-9 rounded-xl border ${
              darkMode ? 'bg-white/[0.03] border-white/10' : 'bg-black/[0.02] border-black/5'
            }`}>
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Droplets className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-[13px] font-bold">{whoInfo.maxTablespoons.toFixed(1)}</span>
                <span className="text-[10px] text-zinc-500">tbsp/day</span>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`w-9 h-9 grid place-items-center rounded-xl border transition-all active:scale-95 cursor-pointer ${
                darkMode 
                  ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                  : 'bg-black/5 border-black/5 hover:bg-black/10'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 pb-28">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fade-in">
            {/* Hero */}
            <div className="grid lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                <div className="relative group h-full">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 rounded-[28px] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
                  <div className={`relative h-full rounded-[26px] border overflow-hidden ${
                    darkMode ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white/80 border-zinc-200/60'
                  } backdrop-blur-2xl shadow-xl`}>
                    <div className="absolute inset-0">
                      <div className="absolute -top-24 -right-24 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />
                      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-fuchsia-500/20 rounded-full blur-3xl" />
                    </div>
                    <div className="relative p-7 sm:p-9">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Live Scanner</span>
                      </div>
                      
                      <h2 className="text-[32px] sm:text-[40px] font-bold tracking-tight leading-[1.1] mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        See sugar in
                        <br />
                        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent">tablespoons</span>
                      </h2>
                      <p className={`text-[15px] leading-relaxed max-w-lg mb-7 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        Stop guessing grams. Point your camera at any packaged food and instantly see how many tablespoons of sugar you're really eating.
                      </p>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => setIsScanning(true)}
                          className="group/btn relative h-[52px] px-6 rounded-2xl bg-zinc-950 text-white font-semibold shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-violet-600/20 transition-all active:scale-[0.98] overflow-hidden cursor-pointer"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                          <span className="relative flex items-center justify-center gap-2.5">
                            <Scan className="w-5 h-5" />
                            Scan Barcode
                            <ChevronRight className="w-4 h-4 opacity-70 group-hover/btn:translate-x-0.5 transition-transform" />
                          </span>
                        </button>
                        <button
                          onClick={() => setActiveTab('scan')}
                          className={`h-[52px] px-6 rounded-2xl font-semibold border backdrop-blur-xl transition-all active:scale-[0.98] cursor-pointer ${
                            darkMode
                              ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                              : 'bg-black/5 border-black/10 hover:bg-black/10 text-zinc-900'
                          }`}
                        >
                          <span className="flex items-center justify-center gap-2">
                            <Search className="w-4.5 h-4.5" />
                            Enter manually
                          </span>
                        </button>
                      </div>

                      {stats.total > 0 && (
                        <div className="mt-8 pt-6 border-t border-zinc-800/50 flex items-center gap-6">
                          {[
                            { label: 'Total scans', value: stats.total, color: 'zinc' },
                            { label: 'Safe', value: stats.safe, color: 'emerald' },
                            { label: 'Harmful', value: stats.harmful, color: 'red' },
                          ].map(item => (
                            <div key={item.label} className="flex items-center gap-2.5">
                              <div className={`w-2 h-8 rounded-full bg-${item.color}-500`} />
                              <div>
                                <div className="text-[22px] font-bold leading-none">{item.value}</div>
                                <div className="text-[11px] text-zinc-500 -mt-0.5">{item.label}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Guide */}
              <div className={`rounded-[26px] border backdrop-blur-2xl p-6 ${
                darkMode ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white/80 border-zinc-200/60'
              } shadow-xl`}>
                <h3 className="font-bold text-[17px] mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-violet-500/10 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-violet-600" />
                  </div>
                  Sugar Scale
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'Safe', range: '< 5g', color: 'emerald', desc: 'Eat freely', icon: '✓' },
                    { name: 'Moderate', range: '5-15g', color: 'amber', desc: 'Limit intake', icon: '!' },
                    { name: 'Harmful', range: '> 15g', color: 'red', desc: 'Avoid often', icon: '✕' },
                  ].map(item => (
                    <div key={item.name} className={`group relative overflow-hidden rounded-2xl p-3.5 border transition-all hover:scale-[1.02] ${
                      darkMode ? 'bg-zinc-800/50 border-zinc-700/50 hover:bg-zinc-800' : 'bg-zinc-50 border-zinc-200 hover:bg-white hover:shadow-md'
                    }`}>
                      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${item.color}-500`} />
                      <div className="flex items-center justify-between pl-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-lg bg-${item.color}-500/15 flex items-center justify-center text-${item.color}-600 font-bold text-[13px]`}>
                            {item.icon}
                          </div>
                          <div>
                            <div className="font-semibold text-[14px] leading-none">{item.name}</div>
                            <div className="text-[11px] text-zinc-500 mt-0.5">{item.desc}</div>
                          </div>
                        </div>
                        <div className={`text-[12px] font-mono font-medium px-2.5 py-1 rounded-lg bg-${item.color}-500/10 text-${item.color}-600 dark:text-${item.color}-400`}>
                          {item.range}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={`mt-4 p-3 rounded-xl text-center ${darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50'}`}>
                  <div className="text-[11px] text-zinc-500 uppercase tracking-wide font-medium mb-1">Per 100g • WHO Standard</div>
                  <div className="text-[13px] font-medium">1 tablespoon = 15g sugar</div>
                </div>
              </div>
            </div>

            {/* Demo Products */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold leading-tight">Try it now</h3>
                    <p className="text-[13px] text-zinc-500 -mt-0.5">Popular Indian snacks • Tap to analyze</p>
                  </div>
                </div>
              </div>

              <div className={`rounded-[26px] border backdrop-blur-2xl p-5 sm:p-6 ${
                darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white/60 border-zinc-200/60'
              } shadow-xl`}>
                <DemoProducts onSelect={handleDemoSelect} />
              </div>
            </div>

            {/* Info cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Zap, title: 'Instant results', desc: 'Scan any barcode worldwide', color: 'violet' },
                { icon: HeartPulse, title: 'Health scores', desc: 'Color-coded for safety', color: 'emerald' },
                { icon: BarChart3, title: 'Track history', desc: 'See your sugar trends', color: 'blue' },
              ].map(card => (
                <div key={card.title} className={`group relative overflow-hidden rounded-[20px] border p-5 transition-all hover:-translate-y-0.5 ${
                  darkMode ? 'bg-zinc-900/50 border-zinc-800 hover:bg-zinc-900/80 hover:border-zinc-700' : 'bg-white/70 border-zinc-200/60 hover:bg-white hover:shadow-lg'
                } backdrop-blur-xl`}>
                  <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-${card.color}-500/10 blur-2xl group-hover:bg-${card.color}-500/20 transition-colors`} />
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-xl bg-${card.color}-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <card.icon className={`w-5 h-5 text-${card.color}-600 dark:text-${card.color}-400`} />
                    </div>
                    <h4 className="font-semibold mb-1">{card.title}</h4>
                    <p className={`text-[13px] leading-snug ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'scan' && (
          <div className="max-w-xl mx-auto space-y-5 animate-fade-in">
            <ManualEntry onSubmit={handleScan} isLoading={isLoading} />

            {/* Custom Calculator */}
            <CustomCalculator
              onResult={(product) => {
                setCurrentProduct(product);
                const h: ScanHistoryItem = {
                  barcode: 'custom-' + Date.now(),
                  name: product.name,
                  brand: product.brand,
                  imageUrl: '',
                  category: product.analysis.category as any,
                  totalTablespoons: product.nutrition.totalSugarsTablespoons,
                  totalGrams: product.nutrition.totalSugarsGrams,
                  timestamp: Date.now(),
                  found: true,
                };
                setHistory(prev => [h, ...prev].slice(0, 50));
              }}
            />

            <div className={`rounded-[24px] border backdrop-blur-xl p-5 ${
              darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white/70 border-zinc-200/60'
            }`}>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                Or try a demo product
              </h3>
              <DemoProducts onSelect={handleDemoSelect} />
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="max-w-3xl mx-auto animate-fade-in">
            <History
              history={history}
              onSelect={handleHistorySelect}
              onClear={handleClearHistory}
            />
          </div>
        )}

        {activeTab === 'learn' && (
          <div className="max-w-4xl mx-auto space-y-5 animate-fade-in">
            <div className={`rounded-[28px] border backdrop-blur-2xl overflow-hidden shadow-xl ${
              darkMode ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white/80 border-zinc-200/60'
            }`}>
              <div className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 p-[1.5px]">
                <div className={`rounded-[26px] p-8 ${darkMode ? 'bg-zinc-950' : 'bg-white'}`}>
                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 grid place-items-center flex-shrink-0 shadow-lg shadow-violet-600/20">
                      <Lightbulb className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h2 className="text-[26px] font-bold leading-tight mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        The truth about sugar
                      </h2>
                      <p className={`${darkMode ? 'text-zinc-400' : 'text-zinc-600'} leading-relaxed`}>
                        Most packaged foods hide sugar under 50+ different names. Learn to spot them and protect your health.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className={`rounded-[24px] border backdrop-blur-xl p-6 ${
                darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white/70 border-zinc-200/60'
              }`}>
                <h3 className="font-bold text-[17px] mb-4 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 grid place-items-center">
                    <HeartPulse className="w-4.5 h-4.5 text-red-600" />
                  </div>
                  WHO Limits
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Ideal daily', value: '25g', sub: '1.7 tbsp • 5% calories', color: 'emerald' },
                    { label: 'Maximum', value: '50g', sub: '3.3 tbsp • 10% calories', color: 'amber' },
                    { label: 'Average Indian', value: '90g', sub: '3.6x over limit!', color: 'red' },
                  ].map(row => (
                    <div key={row.label} className="flex items-center justify-between">
                      <div>
                        <div className="text-[13px] font-medium">{row.label}</div>
                        <div className="text-[11px] text-zinc-500">{row.sub}</div>
                      </div>
                      <div className={`text-[20px] font-bold text-${row.color}-600 dark:text-${row.color}-400`}>{row.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`rounded-[24px] border backdrop-blur-xl p-6 ${
                darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white/70 border-zinc-200/60'
              }`}>
                <h3 className="font-bold text-[17px] mb-4 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 grid place-items-center">
                    <AlertTriangle className="w-4.5 h-4.5 text-amber-600" />
                  </div>
                  Hidden sugars
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {['Sucrose', 'Fructose', 'Corn Syrup', 'Dextrose', 'Maltose', 'HFCS', 'Cane Sugar', 'Agave', 'Honey', 'Maple Syrup', '+40 more'].map(name => (
                    <span key={name} className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                      darkMode ? 'bg-zinc-800/70 border-zinc-700/50' : 'bg-zinc-50 border-zinc-200'
                    }`}>
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={`rounded-[24px] border backdrop-blur-xl p-6 ${
              darkMode ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white/70 border-zinc-200/60'
            }`}>
              <h3 className="font-bold text-[17px] mb-4">Sugar shocks</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { product: 'Coca Cola (600ml)', sugar: '14.1 tbsp', color: 'red' },
                  { product: 'Dairy Milk (36g)', sugar: '1.2 tbsp', color: 'red' },
                  { product: 'Maggi (70g)', sugar: '0.14 tbsp', color: 'emerald' },
                  { product: 'Parle-G (56g)', sugar: '1.6 tbsp', color: 'amber' },
                  { product: 'Frooti (200ml)', sugar: '1.9 tbsp', color: 'red' },
                  { product: 'Lays (50g)', sugar: '0.1 tbsp', color: 'emerald' },
                ].map(item => (
                  <div key={item.product} className={`flex items-center justify-between p-3 rounded-xl border ${
                    darkMode ? 'bg-zinc-800/30 border-zinc-700/30' : 'bg-zinc-50 border-zinc-200/50'
                  }`}>
                    <span className="text-[13px]">{item.product}</span>
                    <span className={`text-[13px] font-bold text-${item.color}-600`}>{item.sugar}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 z-40">
        <div className="mx-auto max-w-md px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className={`relative flex items-center justify-around h-[68px] rounded-[24px] border shadow-2xl backdrop-blur-2xl ${
            darkMode ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white/90 border-zinc-200/70'
          }`}>
            {[
              { id: 'home', label: 'Home', icon: HomeIcon },
              { id: 'scan', label: 'Scan', icon: Scan },
              { id: 'history', label: 'History', icon: Clock },
              { id: 'learn', label: 'Learn', icon: BookOpen },
            ].map(tab => {
              const active = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className="relative flex flex-col items-center justify-center gap-1 w-20 h-full transition-all active:scale-95 cursor-pointer"
                >
                  {active && (
                    <div className="absolute inset-2 bg-violet-500/10 dark:bg-violet-500/15 rounded-[16px]" />
                  )}
                  <Icon className={`relative w-[22px] h-[22px] transition-all ${active ? 'text-violet-600 dark:text-violet-400 scale-110' : 'text-zinc-400'}`} strokeWidth={active ? 2.5 : 2} />
                  <span className={`relative text-[11px] font-medium transition-colors ${active ? 'text-violet-600 dark:text-violet-400' : 'text-zinc-500'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {isScanning && (
        <BarcodeScanner onScan={handleScan} isScanning={isScanning} onStop={() => setIsScanning(false)} />
      )}

      {isLoading && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 backdrop-blur-2xl p-4">
          <div className={`w-full max-w-[320px] rounded-[28px] border p-8 text-center shadow-2xl animate-scale-in ${
            darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            <div className="relative mx-auto w-16 h-16 mb-4">
              <div className="absolute inset-0 rounded-full border-[3px] border-violet-500/20" />
              <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-violet-600 animate-spin" />
              <div className="absolute inset-[10px] rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 grid place-items-center shadow-lg">
                <Search className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="font-bold text-[18px]">Finding product...</h3>
            <p className="text-[13px] text-zinc-500 mt-1">Checking global database</p>
          </div>
        </div>
      )}
    </div>
  );
}