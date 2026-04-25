export enum HealthCategory {
  SAFE = 'safe',
  MODERATE = 'moderate',
  HARMFUL = 'harmful',
  UNKNOWN = 'unknown',
}

export interface ProductNutrition {
  sugarsPer100g: number; // grams of sugar per 100g
  totalSugarsGrams: number; // total grams in the packet
  totalSugarsTablespoons: number; // converted to tablespoons
  packetWeight: number; // in grams
  energyPer100g: number; // kcal
  fatPer100g: number;
  saltPer100g: number;
  fiberPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
}

export interface SugarAnalysis {
  category: HealthCategory;
  color: string;
  emoji: string;
  message: string;
  detailMessage: string;
  percentageOfDailyLimit: number; // % of WHO recommended daily sugar intake
}

export interface ProductInfo {
  barcode: string;
  name: string;
  brand: string;
  imageUrl: string;
  nutrition: ProductNutrition;
  analysis: SugarAnalysis;
  category: string; // e.g., "Biscuits", "Chips", "Noodles"
  found: boolean;
}

export interface ScanHistoryItem {
  barcode: string;
  name: string;
  brand: string;
  imageUrl: string;
  category: HealthCategory;
  totalTablespoons: number;
  totalGrams: number;
  timestamp: number;
  found: boolean;
}
