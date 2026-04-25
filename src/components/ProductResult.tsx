import { ProductInfo } from '../types';
import { getHealthStyles } from '../utils/sugarAnalyzer';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Droplets,
  Scale,
  Info,
  AlertOctagon,
  TrendingUp,
  UtensilsCrossed,
} from 'lucide-react';

interface ProductResultProps {
  product: ProductInfo;
  onBack: () => void;
}

export default function ProductResult({ product, onBack }: ProductResultProps) {
  const styles = getHealthStyles(product.analysis.category);
  const { nutrition, analysis } = product;
  const dailyLimitGrams = 25; // WHO recommended
  const progressPercentage = Math.min((analysis.percentageOfDailyLimit / 150) * 100, 100);

  // Get icon based on category
  const getCategoryIcon = () => {
    switch (analysis.category) {
      case 'safe':
        return <CheckCircle2 className="w-8 h-8 text-emerald-500" />;
      case 'moderate':
        return <AlertTriangle className="w-8 h-8 text-amber-500" />;
      case 'harmful':
        return <XCircle className="w-8 h-8 text-red-500" />;
      default:
        return <Info className="w-8 h-8 text-gray-500" />;
    }
  };

  // Sugar visualization with spoon icons
  const getVisualSugarSpreads = () => {
    const fullSpoons = Math.floor(nutrition.totalSugarsTablespoons);
    const partialSpoon = nutrition.totalSugarsTablespoons - fullSpoons;
    const totalVisual = Math.max(Math.ceil(nutrition.totalSugarsTablespoons), 1);

    return (
      <div className="flex items-center justify-center flex-wrap gap-2">
        {Array.from({ length: totalVisual }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold ${
                i < fullSpoons
                  ? analysis.category === 'safe'
                    ? 'bg-emerald-100 text-emerald-700'
                    : analysis.category === 'moderate'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {i < fullSpoons ? '🥄' : partialSpoon > 0 ? '½' : ' '}
            </div>
            <span className="text-[9px] text-gray-400 mt-0.5">
              {i < fullSpoons ? '1' : partialSpoon > 0 ? partialSpoon.toFixed(1) : ''}
            </span>
          </div>
        ))}
        {totalVisual <= 0 && (
          <div className="text-gray-400 text-sm">No sugar detected</div>
        )}
      </div>
    );
  };

  // Determine the severity message
  const getSeverityBanner = () => {
    if (analysis.category === 'safe') {
      return (
        <div className="bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">✅ Safe & Healthy Choice!</h3>
              <p className="text-sm text-white/80">You can enjoy this snack without worry</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-xl p-3 text-sm">
            {analysis.detailMessage}
          </div>
        </div>
      );
    }

    if (analysis.category === 'moderate') {
      return (
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">⚠️ Moderate Sugar Content</h3>
              <p className="text-sm text-white/80">You can have it occasionally but not daily</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-xl p-3 text-sm">
            {analysis.detailMessage}
          </div>
        </div>
      );
    }

    return (
      <div className="bg-gradient-to-r from-red-500 to-rose-600 rounded-2xl p-5 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white/20 p-2 rounded-xl">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">🚫 HIGH Sugar — Harmful!</h3>
            <p className="text-sm text-white/80">Regular consumption is very bad for health</p>
          </div>
        </div>
        <div className="bg-white/20 rounded-xl p-3 text-sm">
          {analysis.detailMessage}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className={`${
        analysis.category === 'safe'
          ? 'bg-gradient-to-r from-emerald-500 to-teal-600'
          : analysis.category === 'moderate'
          ? 'bg-gradient-to-r from-amber-500 to-orange-600'
          : 'bg-gradient-to-r from-red-500 to-rose-600'
      } p-4 shadow-lg`}>
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-white/90 hover:text-white p-1 rounded-lg hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h2 className="text-white font-bold text-lg truncate">{product.name}</h2>
            <p className="text-white/80 text-sm">{product.brand}</p>
          </div>
          <div className="flex items-center gap-1 bg-white/20 px-3 py-1.5 rounded-full">
            {getCategoryIcon()}
            <span className="text-white font-semibold text-sm capitalize">
              {analysis.category === 'safe' ? 'Safe' : analysis.category === 'moderate' ? 'Moderate' : 'Harmful'}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 space-y-4 pb-8">
        {/* Severity Banner */}
        {getSeverityBanner()}

        {/* Main Sugar Display - HERO CARD */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className={`${styles.bgLight} p-5 border-b ${styles.border}`}>
            <div className="text-center mb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Droplets className="w-5 h-5 text-rose-500" />
                <span className="text-gray-500 font-medium text-sm uppercase tracking-wide">
                  Sugar in This Packet
                </span>
              </div>

              {/* BIG Number */}
              <div className="relative inline-block">
                <div className={`text-6xl font-black ${styles.text}`}>
                  {nutrition.totalSugarsTablespoons.toFixed(1)}
                </div>
                <div className="text-xl text-gray-500 font-semibold">
                  Tablespoon{nutrition.totalSugarsTablespoons !== 1 ? 's' : ''}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  ({nutrition.totalSugarsGrams.toFixed(1)}g total in {nutrition.packetWeight}g packet)
                </div>
              </div>
            </div>

            {/* Visual sugar spoons */}
            <div className="mt-2">
              {getVisualSugarSpreads()}
              <p className="text-xs text-gray-400 text-center mt-2">Each 🥄 = 1 tablespoon of sugar</p>
            </div>
          </div>

          {/* Daily Limit Progress Bar */}
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500 font-medium flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                % of Daily Sugar Limit (WHO: 25g)
              </span>
              <span className={`font-bold text-lg ${styles.text}`}>
                {analysis.percentageOfDailyLimit.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  analysis.percentageOfDailyLimit <= 40
                    ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                    : analysis.percentageOfDailyLimit <= 100
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                    : 'bg-gradient-to-r from-red-400 to-red-600'
                }`}
                style={{ width: `${progressPercentage}%` }}
              />
              {/* Limit marker */}
              <div className="absolute top-0 bottom-0 w-0.5 bg-gray-600" style={{ left: '66.7%' }} />
              <div className="absolute -bottom-4 text-[9px] text-gray-400" style={{ left: '66.7%', transform: 'translateX(-50%)' }}>
                100%
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <span className="text-xs text-gray-400">0%</span>
              <span className="text-xs text-gray-400">150%+</span>
            </div>

            {/* Remaining */}
            <div className="mt-4 bg-gray-50 rounded-xl p-3 flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Remaining sugar today:
              </span>
              <span className={`font-bold ${
                Math.max(0, dailyLimitGrams - nutrition.totalSugarsGrams) < 0
                  ? 'text-red-500'
                  : 'text-emerald-600'
              }`}>
                {Math.max(0, dailyLimitGrams - nutrition.totalSugarsGrams).toFixed(1)}g
                {' '}
                ({Math.max(0, (dailyLimitGrams - nutrition.totalSugarsGrams) / 15).toFixed(1)} tbsp)
              </span>
            </div>
          </div>
        </div>

        {/* Sugar Density Analysis */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-2 mb-4">
            <Scale className="w-5 h-5 text-blue-500" />
            <h3 className="font-bold text-gray-800">Sugar Density Breakdown</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600 text-sm">Sugar per 100g</span>
              <span className="font-bold text-gray-800">{nutrition.sugarsPer100g}g</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600 text-sm">Packet Weight</span>
              <span className="font-bold text-gray-800">{nutrition.packetWeight}g</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600 text-sm">Total Sugar in Packet</span>
              <span className={`font-bold text-lg ${styles.text}`}>{nutrition.totalSugarsGrams}g</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600 text-sm">In Tablespoons</span>
              <span className={`font-bold text-xl ${styles.text}`}>
                {nutrition.totalSugarsTablespoons.toFixed(1)} 🥄
              </span>
            </div>
          </div>

          {/* Classification legend */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`rounded-lg p-2 ${
                analysis.category === 'safe' ? 'bg-emerald-100 ring-2 ring-emerald-400' : 'bg-emerald-50'
              }`}>
                <div className="w-3 h-3 rounded-full bg-emerald-500 mx-auto mb-1" />
                <span className="text-emerald-700 font-medium">Safe</span>
                <p className="text-emerald-600 text-[10px]">{'<'}5g/100g</p>
              </div>
              <div className={`rounded-lg p-2 ${
                analysis.category === 'moderate' ? 'bg-amber-100 ring-2 ring-amber-400' : 'bg-amber-50'
              }`}>
                <div className="w-3 h-3 rounded-full bg-amber-500 mx-auto mb-1" />
                <span className="text-amber-700 font-medium">Moderate</span>
                <p className="text-amber-600 text-[10px]">5-15g/100g</p>
              </div>
              <div className={`rounded-lg p-2 ${
                analysis.category === 'harmful' ? 'bg-red-100 ring-2 ring-red-400' : 'bg-red-50'
              }`}>
                <div className="w-3 h-3 rounded-full bg-red-500 mx-auto mb-1" />
                <span className="text-red-700 font-medium">Harmful</span>
                <p className="text-red-600 text-[10px]">{'>'}15g/100g</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full Nutrition Table */}
        {nutrition.energyPer100g > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <UtensilsCrossed className="w-5 h-5 text-purple-500" />
              <h3 className="font-bold text-gray-800">Full Nutrition (per 100g)</h3>
            </div>
            <div className="divide-y divide-gray-100">
              <NutritionRow label="Energy" value={`${nutrition.energyPer100g} kcal`} />
              <NutritionRow label="Carbohydrates" value={`${nutrition.carbsPer100g}g`} />
              <NutritionRow label="Sugars" value={`${nutrition.sugarsPer100g}g`} highlight />
              <NutritionRow label="Fat" value={`${nutrition.fatPer100g}g`} />
              <NutritionRow label="Protein" value={`${nutrition.proteinPer100g}g`} />
              <NutritionRow label="Fiber" value={`${nutrition.fiberPer100g}g`} />
              <NutritionRow label="Salt" value={`${nutrition.saltPer100g}g`} />
            </div>
          </div>
        )}

        {/* Health Tips */}
        <div className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <AlertOctagon className="w-5 h-5 text-orange-500" />
            <h3 className="font-bold text-gray-800">Health Tips</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              WHO recommends max 25g (1.7 tbsp) of free sugar per day
            </li>
            <li className="flex gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              This product has {nutrition.totalSugarsTablespoons.toFixed(1)} tbsp of sugar
            </li>
            <li className="flex gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              You can still consume {Math.max(0, (dailyLimitGrams - nutrition.totalSugarsGrams)).toFixed(1)}g more sugar today
            </li>
            <li className="flex gap-2">
              <span className="text-amber-500 font-bold">!</span>
              Excess sugar causes: diabetes, obesity, tooth decay, heart disease
            </li>
          </ul>
        </div>

        {/* Category Badge */}
        <div className="text-center flex gap-2 flex-wrap justify-center">
          <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
            Category: {product.category}
          </span>
          {product.barcode && (
            <span className="inline-block bg-gray-100 text-gray-500 text-xs font-medium px-3 py-1.5 rounded-full">
              Barcode: {product.barcode}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function NutritionRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between items-center py-2.5">
      <span className={`text-sm ${highlight ? 'text-rose-600 font-bold' : 'text-gray-600'}`}>
        {label}
      </span>
      <span className={`text-sm ${highlight ? 'text-rose-600 font-bold' : 'text-gray-800 font-semibold'}`}>
        {value}
      </span>
    </div>
  );
}
