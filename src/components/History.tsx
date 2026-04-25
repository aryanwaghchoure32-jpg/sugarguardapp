import { ScanHistoryItem } from '../types';
import { getHealthStyles } from '../utils/sugarAnalyzer';
import { Clock, Trash2, TrendingUp, Droplets } from 'lucide-react';

interface HistoryProps {
  history: ScanHistoryItem[];
  onSelect: (item: ScanHistoryItem) => void;
  onClear: () => void;
}

export default function History({ history, onSelect, onClear }: HistoryProps) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <Clock className="w-16 h-16 mb-4 opacity-50" />
        <h3 className="text-lg font-semibold text-gray-500 mb-1">No Scan History</h3>
        <p className="text-sm text-gray-400 text-center px-4">
          Start scanning barcodes to build your sugar tracking history
        </p>
      </div>
    );
  }

  // Calculate summary stats
  const totalScans = history.length;
  const safeCount = history.filter((h) => h.category === 'safe').length;
  const moderateCount = history.filter((h) => h.category === 'moderate').length;
  const harmfulCount = history.filter((h) => h.category === 'harmful').length;
  const avgSugar = history.length > 0
    ? history.reduce((sum, h) => sum + h.totalGrams, 0) / history.length
    : 0;

  return (
    <div>
      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="bg-white rounded-xl p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-gray-800">{totalScans}</div>
          <div className="text-[10px] text-gray-400 uppercase tracking-wide">Scanned</div>
        </div>
        <div className="bg-emerald-50 rounded-xl p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-emerald-600">{safeCount}</div>
          <div className="text-[10px] text-emerald-500 uppercase tracking-wide">Safe</div>
        </div>
        <div className="bg-amber-50 rounded-xl p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-amber-600">{moderateCount}</div>
          <div className="text-[10px] text-amber-500 uppercase tracking-wide">Moderate</div>
        </div>
        <div className="bg-red-50 rounded-xl p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-red-600">{harmfulCount}</div>
          <div className="text-[10px] text-red-500 uppercase tracking-wide">Harmful</div>
        </div>
      </div>

      {/* Average sugar */}
      <div className="bg-white rounded-xl p-4 shadow-sm mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-500" />
          <div>
            <div className="text-sm font-medium text-gray-800">Avg Sugar per Product</div>
            <div className="text-xs text-gray-400">Across all scanned items</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-gray-800">
            {(avgSugar / 15).toFixed(1)} tbsp
          </div>
          <div className="text-xs text-gray-400">({avgSugar.toFixed(1)}g)</div>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-3 mb-20">
        {history.map((item, index) => {
          const styles = getHealthStyles(item.category);
          const timeAgo = getTimeAgo(item.timestamp);

          return (
            <button
              key={`${item.barcode}-${index}`}
              onClick={() => onSelect(item)}
              className="w-full bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left border border-gray-100 active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                {/* Status Indicator */}
                <div className={`w-3 h-3 rounded-full ${styles.bg} flex-shrink-0`} />

                {/* Product Info */}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-800 text-sm truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-400 truncate">
                    {item.brand} • {timeAgo}
                  </div>
                </div>

                {/* Sugar Content */}
                <div className="text-right flex-shrink-0">
                  <div className="flex items-center gap-1">
                    <Droplets className={`w-3.5 h-3.5 ${styles.text}`} />
                    <span className={`font-bold text-sm ${styles.text}`}>
                      {item.totalTablespoons.toFixed(1)}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400">tbsp sugar</div>
                </div>

                {/* Category Badge */}
                <span className={`${styles.badge} text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize flex-shrink-0`}>
                  {item.category}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Clear History */}
      {history.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 px-4 pb-4 z-10">
          <button
            onClick={onClear}
            className="w-full max-w-lg mx-auto flex items-center justify-center gap-2 bg-red-50 text-red-600 font-medium py-3 px-4 rounded-xl hover:bg-red-100 transition-colors border border-red-200"
          >
            <Trash2 className="w-4 h-4" />
            Clear History
          </button>
        </div>
      )}
    </div>
  );
}

function getTimeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}
