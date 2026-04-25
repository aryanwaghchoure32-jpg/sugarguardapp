import { ProductInfo, HealthCategory } from '../types';
import { findProductByBarcode } from '../data/fallbackProducts';
import { analyzeSugar } from '../utils/sugarAnalyzer';

const GRAMS_PER_TABLESPOON = 15; // 15g sugar = 1 tablespoon

// Fetch product data from OpenFoodFacts API
export async function fetchProductFromAPI(barcode: string): Promise<ProductInfo | null> {
  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (data.status !== 1 || !data.product) {
      return null;
    }

    const product = data.product;
    const nutriments = product.nutriments || {};

    // Get sugar per 100g
    const sugarsPer100g = nutriments.sugars_100g || 0;

    // Try to get the packet weight
    let packetWeight = 100; // default
    const quantity = product.quantity || '';
    // Parse weight from quantity string like "52 g", "100g", "200 g"
    const weightMatch = quantity.match(/(\d+\.?\d*)\s*g/);
    if (weightMatch) {
      packetWeight = parseFloat(weightMatch[1]);
    }

    // Also check serving_size for weight
    if (packetWeight === 100 && product.serving_size) {
      const servingMatch = product.serving_size.match(/(\d+\.?\d*)\s*g/);
      if (servingMatch) {
        packetWeight = parseFloat(servingMatch[1]);
      }
    }

    const totalSugarsGrams = (sugarsPer100g * packetWeight) / 100;
    const totalSugarsTablespoons = totalSugarsGrams / GRAMS_PER_TABLESPOON;

    const nutrition = {
      sugarsPer100g,
      totalSugarsGrams: Math.round(totalSugarsGrams * 10) / 10,
      totalSugarsTablespoons: Math.round(totalSugarsTablespoons * 100) / 100,
      packetWeight,
      energyPer100g: nutriments['energy-kcal_100g'] || 0,
      fatPer100g: nutriments.fat_100g || 0,
      saltPer100g: nutriments.salt_100g || 0,
      fiberPer100g: nutriments.fiber_100g || 0,
      proteinPer100g: nutriments.proteins_100g || 0,
      carbsPer100g: nutriments.carbohydrates_100g || 0,
    };

    const analysis = analyzeSugar(nutrition.sugarsPer100g, nutrition.totalSugarsGrams);

    return {
      barcode,
      name: product.product_name || 'Unknown Product',
      brand: product.brands || 'Unknown Brand',
      imageUrl: product.image_url || '',
      nutrition,
      analysis,
      category: product.categories_tags?.[product.categories_tags.length - 1]?.replace('en:', '').replace(/-/g, ' ') || 'Snack',
      found: true,
    };
  } catch (error) {
    console.error('Error fetching from OpenFoodFacts:', error);
    return null;
  }
}

// Get product from fallback database
export function fetchProductFromFallback(barcode: string): ProductInfo | null {
  const product = findProductByBarcode(barcode);
  if (!product) return null;

  const { nutrition: n } = product;
  const totalSugarsGrams = (n.sugarsPer100g * n.typicalPacketWeight) / 100;
  const totalSugarsTablespoons = totalSugarsGrams / GRAMS_PER_TABLESPOON;

  const nutrition = {
    sugarsPer100g: n.sugarsPer100g,
    totalSugarsGrams: Math.round(totalSugarsGrams * 10) / 10,
    totalSugarsTablespoons: Math.round(totalSugarsTablespoons * 100) / 100,
    packetWeight: n.typicalPacketWeight,
    energyPer100g: n.energyPer100g,
    fatPer100g: n.fatPer100g,
    saltPer100g: n.saltPer100g,
    fiberPer100g: n.fiberPer100g,
    proteinPer100g: n.proteinPer100g,
    carbsPer100g: n.carbsPer100g,
  };

  const analysis = analyzeSugar(nutrition.sugarsPer100g, nutrition.totalSugarsGrams);

  return {
    barcode,
    name: product.name,
    brand: product.brand,
    imageUrl: '',
    nutrition,
    analysis,
    category: product.category,
    found: true,
  };
}

// Main function: try API first, then fallback
export async function scanBarcode(barcode: string): Promise<ProductInfo> {
  // Clean barcode
  const cleanBarcode = barcode.replace(/\s/g, '');

  // Try OpenFoodFacts API first
  const apiProduct = await fetchProductFromAPI(cleanBarcode);
  if (apiProduct) {
    return apiProduct;
  }

  // Try fallback database
  const fallbackProduct = fetchProductFromFallback(cleanBarcode);
  if (fallbackProduct) {
    fallbackProduct.found = true;
    return fallbackProduct;
  }

  // Product not found
  return {
    barcode: cleanBarcode,
    name: `Product (${cleanBarcode})`,
    brand: 'Unknown',
    imageUrl: '',
    nutrition: {
      sugarsPer100g: 0,
      totalSugarsGrams: 0,
      totalSugarsTablespoons: 0,
      packetWeight: 0,
      energyPer100g: 0,
      fatPer100g: 0,
      saltPer100g: 0,
      fiberPer100g: 0,
      proteinPer100g: 0,
      carbsPer100g: 0,
    },
    analysis: {
      category: HealthCategory.UNKNOWN,
      color: 'gray',
      emoji: '❓',
      message: 'Product Not Found',
      detailMessage: 'This product was not found in our database. Try searching on OpenFoodFacts.org or enter the weight manually.',
      percentageOfDailyLimit: 0,
    },
    category: 'Unknown',
    found: false,
  };
}
