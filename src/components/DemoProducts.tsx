import { useState } from 'react';
import { demoProducts, getDemoProductInfo, demoCategories } from '../data/demoProducts';
import { getHealthStyles } from '../utils/sugarAnalyzer';
import { ProductInfo } from '../types';
import { ChevronRight, Zap } from 'lucide-react';

interface DemoProductsProps {
  onSelect: (product: ProductInfo) => void;
}

export default function DemoProducts({ onSelect }: DemoProductsProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? demoProducts
      : demoProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Try Demo Products
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Tap any product to see its sugar analysis instantly
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide">
        {demoCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            <span>{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map((product) => {
          const info = getDemoProductInfo(product);
          const styles = getHealthStyles(info.analysis.category);
          const tbsp = info.nutrition.totalSugarsTablespoons;

          return (
            <button
              key={product.id}
              onClick={() => onSelect(info)}
              className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all active:scale-[0.97] text-left group"
            >
              {/* Emoji + Status Dot */}
              <div className="flex items-start justify-between mb-2">
                <span className="text-3xl">{product.emoji}</span>
                <div className={`w-2.5 h-2.5 rounded-full ${styles.bg}`} />
              </div>

              {/* Product Name */}
              <div className="font-semibold text-gray-800 text-sm leading-tight mb-0.5 line-clamp-2">
                {product.name}
              </div>
              <div className="text-[11px] text-gray-400 mb-2">{product.brand}</div>

              {/* Sugar Display */}
              <div className={`${styles.bgLight} rounded-lg p-2 mb-2`}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`text-lg font-black ${styles.text}`}>
                      {tbsp.toFixed(1)}
                    </div>
                    <div className={`text-[10px] font-medium ${styles.text} opacity-80`}>
                      tbsp sugar
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500 font-medium">
                      {product.packetWeight}g
                    </div>
                    <div className="text-[10px] text-gray-400">packet</div>
                  </div>
                </div>
              </div>

              {/* Category + Arrow */}
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-medium ${styles.text} capitalize`}>
                  {info.analysis.category}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p className="text-sm">No products in this category yet</p>
        </div>
      )}
    </div>
  );
}
