import { useState } from 'react';
import { Search, AlertCircle } from 'lucide-react';

interface ManualEntryProps {
  onSubmit: (barcode: string) => void;
  isLoading: boolean;
}

export default function ManualEntry({ onSubmit, isLoading }: ManualEntryProps) {
  const [barcode, setBarcode] = useState('');
  const [packetWeight, setPacketWeight] = useState('');
  const [error, setError] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = barcode.trim();
    if (!trimmed) {
      setError('Please enter a barcode number');
      return;
    }
    if (!/^\d{8,13}$/.test(trimmed)) {
      setError('Barcode should be 8-13 digits (e.g., 8901725181254)');
      return;
    }

    onSubmit(trimmed);
  };

  // Common barcode prefixes for reference
  const barcodePrefixes = [
    { prefix: '890', country: 'India', flag: '🇮🇳' },
    { prefix: '490-499', country: 'Japan', flag: '🇯🇵' },
    { prefix: '690-699', country: 'China', flag: '🇨🇳' },
    { prefix: '500-509', country: 'UK', flag: '🇬🇧' },
    { prefix: '300-379', country: 'France', flag: '🇫🇷' },
    { prefix: '400-440', country: 'Germany', flag: '🇩🇪' },
    { prefix: '000-019', country: 'USA', flag: '🇺🇸' },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4">
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5 text-white" />
          <h3 className="text-white font-bold text-lg">Manual Barcode Entry</h3>
        </div>
        <p className="text-blue-100 text-sm mt-1">
          Type the barcode number printed on the product
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {/* Barcode Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Barcode Number *
          </label>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={barcode}
            onChange={(e) => {
              setBarcode(e.target.value.replace(/\D/g, ''));
              setError('');
            }}
            placeholder="e.g., 8901725181254"
            className="w-full px-4 py-3 text-lg font-mono border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            maxLength={13}
            autoFocus
          />
          {error && (
            <div className="flex items-center gap-1.5 mt-2 text-red-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Advanced Options */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-blue-500 text-sm font-medium hover:text-blue-600 transition-colors"
        >
          {showAdvanced ? '▲ Hide' : '▼ Show'} advanced options
        </button>

        {showAdvanced && (
          <div className="space-y-3 p-4 bg-gray-50 rounded-xl">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Packet Weight (grams) - Optional
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={packetWeight}
                onChange={(e) => setPacketWeight(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g., 100"
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
              />
              <p className="text-xs text-gray-400 mt-1">
                If you know the packet weight, enter it for more accurate results
              </p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !barcode}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3.5 px-6 rounded-xl hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98] shadow-lg shadow-blue-500/25"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Searching database...
            </span>
          ) : (
            '🔍 Look Up Product'
          )}
        </button>
      </form>

      {/* Help Section */}
      <div className="px-5 pb-5">
        <div className="bg-blue-50 rounded-xl p-4">
          <h4 className="font-semibold text-blue-800 text-sm mb-2">
            📍 Where to find the barcode?
          </h4>
          <p className="text-blue-600 text-xs leading-relaxed">
            Look for the barcode on the back or bottom of the product packaging. It's usually a
            series of 8-13 digits below the barcode lines.
          </p>
        </div>

        {/* Barcode Prefix Guide */}
        <details className="mt-3">
          <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
            🌍 Country code prefixes
          </summary>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-xs">
            {barcodePrefixes.map((p) => (
              <div key={p.prefix} className="bg-gray-50 rounded-lg px-2 py-1.5 flex items-center gap-1.5">
                <span>{p.flag}</span>
                <span className="text-gray-500">{p.prefix}</span>
                <span className="text-gray-700 font-medium">{p.country}</span>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
