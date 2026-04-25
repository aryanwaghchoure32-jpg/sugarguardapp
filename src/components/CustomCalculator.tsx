import { useState, useMemo } from 'react';
import { analyzeSugar } from '../utils/sugarAnalyzer';
import { ProductInfo } from '../types';
import { Calculator, Droplets, Info, ArrowRight, Sparkles } from 'lucide-react';

interface CustomCalculatorProps {
  barcode?: string;
  onResult: (product: ProductInfo) => void;
}

export default function CustomCalculator({ barcode, onResult }: CustomCalculatorProps) {
  const [productName, setProductName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [packetWeight, setPacketWeight] = useState('');
  const [sugarPer100g, setSugarPer100g] = useState('');
  const GRAMS_PER_TABLESPOON = 15;

  const calculation = useMemo(() => {
    const weight = parseFloat(packetWeight) || 0;
    const sugar = parseFloat(sugarPer100g) || 0;

    if (weight <= 0 || sugar < 0) return null;

    const totalGrams = (sugar * weight) / 100;
    const totalTbsp = totalGrams / GRAMS_PER_TABLESPOON;
    const analysis = analyzeSugar(sugar, totalGrams);

    return { totalGrams, totalTbsp, analysis, weight, sugar };
  }, [packetWeight, sugarPer100g]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calculation) return;

    const product: ProductInfo = {
      barcode: barcode || '',
      name: productName || 'Custom Product',
      brand: brandName || 'Manual Entry',
      imageUrl: '',
      nutrition: {
        sugarsPer100g: calculation.sugar,
        totalSugarsGrams: Math.round(calculation.totalGrams * 10) / 10,
        totalSugarsTablespoons: Math.round(calculation.totalTbsp * 100) / 100,
        packetWeight: calculation.weight,
        energyPer100g: 0,
        fatPer100g: 0,
        saltPer100g: 0,
        fiberPer100g: 0,
        proteinPer100g: 0,
        carbsPer100g: 0,
      },
      analysis: calculation.analysis,
      category: 'Custom',
      found: true,
    };

    onResult(product);
  };

  const healthColor = calculation?.analysis.category === 'safe'
    ? 'text-emerald-600' : calculation?.analysis.category === 'moderate'
    ? 'text-amber-600' : 'text-red-600';

  const healthBg = calculation?.analysis.category === 'safe'
    ? 'bg-emerald-50 border-emerald-200' : calculation?.analysis.category === 'moderate'
    ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';

  const healthBar = calculation?.analysis.category === 'safe'
    ? 'bg-emerald-500' : calculation?.analysis.category === 'moderate'
    ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="rounded-[24px] border backdrop-blur-xl overflow-hidden shadow-lg">
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-[16px]">Calculate Custom Sugar</h3>
            <p className="text-white/80 text-[12px]">Product not found? Enter details manually</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {/* Product name & brand */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12px] font-semibold text-zinc-500 mb-1.5 uppercase tracking-wide">
              Product Name
            </label>
            <input
              type="text"
              value={productName}
              onChange={e => setProductName(e.target.value)}
              placeholder="e.g., My Snack"
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-[14px] outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-zinc-500 mb-1.5 uppercase tracking-wide">
              Brand
            </label>
            <input
              type="text"
              value={brandName}
              onChange={e => setBrandName(e.target.value)}
              placeholder="e.g., Local Brand"
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-[14px] outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
            />
          </div>
        </div>

        {/* The important inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12px] font-semibold text-zinc-500 mb-1.5 uppercase tracking-wide">
              📦 Packet Weight (g) *
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={packetWeight}
              onChange={e => setPacketWeight(e.target.value)}
              placeholder="e.g., 100"
              min="1"
              step="any"
              className="w-full px-3.5 py-3 rounded-xl border-2 border-violet-200 bg-violet-50/50 text-[16px] font-semibold text-center outline-none focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-500/20 transition-all"
              required
            />
            <p className="text-[10px] text-zinc-400 mt-1">Total weight printed on packet</p>
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-zinc-500 mb-1.5 uppercase tracking-wide">
              🍬 Sugar per 100g *
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={sugarPer100g}
              onChange={e => setSugarPer100g(e.target.value)}
              placeholder="e.g., 24"
              min="0"
              step="any"
              className="w-full px-3.5 py-3 rounded-xl border-2 border-rose-200 bg-rose-50/50 text-[16px] font-semibold text-center outline-none focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-rose-500/20 transition-all"
              required
            />
            <p className="text-[10px] text-zinc-400 mt-1">From nutrition label</p>
          </div>
        </div>

        {/* Live preview */}
        {calculation && (
          <div className={`${healthBg} border rounded-2xl p-4 transition-all`}>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <span className="text-[12px] font-bold uppercase tracking-wide text-zinc-600">Live Preview</span>
            </div>

            <div className="flex items-center justify-between mb-3">
              <div>
                <div className={`text-[32px] font-black leading-none ${healthColor}`}>
                  {calculation.totalTbsp.toFixed(1)}
                </div>
                <div className="text-[13px] text-zinc-500 font-medium">
                  Tablespoons of Sugar
                </div>
              </div>
              <div className="text-right">
                <div className="text-[18px] font-bold text-zinc-700">
                  {calculation.totalGrams.toFixed(1)}g
                </div>
                <div className="text-[11px] text-zinc-500">in {calculation.weight}g pack</div>
              </div>
            </div>

            {/* Health bar */}
            <div className="w-full bg-zinc-200 rounded-full h-3 overflow-hidden">
              <div className={`h-full rounded-full ${healthBar} transition-all`}
                style={{ width: `${Math.min(100, (calculation.totalTbsp / 5) * 100)}%` }} />
            </div>

            <div className="flex items-center justify-between mt-2">
              <span className={`text-[12px] font-bold ${healthColor} capitalize`}>
                {calculation.analysis.emoji} {calculation.analysis.category}
              </span>
              <span className="text-[11px] text-zinc-500">
                {calculation.analysis.percentageOfDailyLimit.toFixed(0)}% of daily limit
              </span>
            </div>
          </div>
        )}

        {/* Where to find info */}
        <div className="bg-zinc-50 rounded-xl p-3.5 border border-zinc-100">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
            <div className="text-[11px] text-zinc-500 leading-relaxed">
              <strong>Where to find this info?</strong> Look at the back of the packet. Find the
              "Nutrition Facts" table. Look for <strong>"Total Sugars"</strong> per 100g and the
              <strong> net weight</strong> of the packet.
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!calculation || !packetWeight || sugarPer100g === ''}
          className="w-full h-[50px] rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold shadow-lg shadow-violet-600/20 hover:shadow-xl hover:shadow-violet-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
        >
          <Droplets className="w-5 h-5" />
          Calculate & View Report
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
