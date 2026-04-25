import { HealthCategory, SugarAnalysis } from '../types';

const GRAMS_PER_TABLESPOON = 15; // 15g of sugar = 1 tablespoon
const WHO_DAILY_SUGAR_LIMIT_GRAMS = 25; // WHO recommends max 25g free sugar per day

export function analyzeSugar(sugarsPer100g: number, totalSugarsGrams: number): SugarAnalysis {
  const totalSugarsTablespoons = totalSugarsGrams / GRAMS_PER_TABLESPOON;
  const percentageOfDailyLimit = (totalSugarsGrams / WHO_DAILY_SUGAR_LIMIT_GRAMS) * 100;

  // Determine health category based on sugar density (per 100g) and total sugar
  // WHO guidelines for adults: max 25g free sugars per day

  // LOW SUGAR: < 5g per 100g (green)
  // MEDIUM SUGAR: 5-15g per 100g (orange/yellow)
  // HIGH SUGAR: > 15g per 100g (red)
  
  // Also factor in total sugar content in the product

  let category: HealthCategory;
  let color: string;
  let emoji: string;
  let message: string;
  let detailMessage: string;

  if (sugarsPer100g <= 0 && totalSugarsGrams <= 0) {
    // Handle unknown products
    category = HealthCategory.UNKNOWN;
    color = '#6B7280';
    emoji = '❓';
    message = 'No Data Available';
    detailMessage = 'Nutritional information is not available for this product.';
  } else if (sugarsPer100g < 5 && totalSugarsGrams < 5) {
    // Very low sugar - SAFE
    category = HealthCategory.SAFE;
    color = '#10B981'; // green
    emoji = '✅';
    message = 'Safe & Healthy Choice!';
    detailMessage = `This product contains very low sugar — only ${totalSugarsTablespoons.toFixed(1)} tablespoons (${totalSugarsGrams.toFixed(1)}g). It's a safe snack option! Only ${percentageOfDailyLimit.toFixed(0)}% of your daily sugar limit.`;
  } else if (sugarsPer100g < 5) {
    // Low sugar density but total might be moderate
    if (percentageOfDailyLimit <= 40) {
      category = HealthCategory.SAFE;
      color = '#10B981';
      emoji = '✅';
      message = 'Safe Choice';
      detailMessage = `Low sugar density (${sugarsPer100g}g/100g). Total sugar: ${totalSugarsTablespoons.toFixed(1)} tbsp (${totalSugarsGrams.toFixed(1)}g). You can enjoy this safely. ${percentageOfDailyLimit.toFixed(0)}% of daily limit.`;
    } else {
      category = HealthCategory.MODERATE;
      color = '#F59E0B';
      emoji = '⚠️';
      message = 'Moderate — Can Consume';
      detailMessage = `Sugar density is low (${sugarsPer100g}g/100g), but the packet size means total sugar is ${totalSugarsTablespoons.toFixed(1)} tbsp (${totalSugarsGrams.toFixed(1)}g). That's ${percentageOfDailyLimit.toFixed(0)}% of your daily sugar limit. Enjoy in moderation.`;
    }
  } else if (sugarsPer100g >= 5 && sugarsPer100g <= 15) {
    // Medium sugar - MODERATE
    category = HealthCategory.MODERATE;
    color = '#F59E0B'; // orange
    emoji = '⚠️';
    message = 'Moderate — Can Consume in Limits';
    detailMessage = `This product contains moderate sugar — ${sugarsPer100g}g per 100g. The entire packet has ${totalSugarsTablespoons.toFixed(1)} tablespoons (${totalSugarsGrams.toFixed(1)}g) of sugar, which is about ${percentageOfDailyLimit.toFixed(0)}% of the recommended daily limit of 25g. You can have it occasionally but not daily.`;
  } else if (sugarsPer100g > 15 && sugarsPer100g <= 30) {
    // High sugar - HARMFUL
    category = HealthCategory.HARMFUL;
    color = '#EF4444'; // red
    emoji = '🚫';
    message = 'High Sugar — Harmful if Consumed Regularly';
    detailMessage = `⚠️ WARNING: This product is HIGH in sugar at ${sugarsPer100g}g per 100g! The entire packet packs ${totalSugarsTablespoons.toFixed(1)} tablespoons (${totalSugarsGrams.toFixed(1)}g) of sugar — that's ${percentageOfDailyLimit.toFixed(0)}% of your ENTIRE daily sugar limit in ONE snack! Regular consumption can lead to diabetes, obesity, and tooth decay.`;
  } else {
    // Very high sugar - VERY HARMFUL
    category = HealthCategory.HARMFUL;
    color = '#DC2626'; // deep red
    emoji = '☠️';
    message = 'VERY High Sugar — Extremely Harmful!';
    detailMessage = `🚨 DANGER: This product is EXTREMELY HIGH in sugar at ${sugarsPer100g}g per 100g! The entire packet contains ${totalSugarsTablespoons.toFixed(1)} tablespoons (${totalSugarsGrams.toFixed(1)}g) of sugar — that's ${percentageOfDailyLimit.toFixed(0)}% of your daily limit! This is worse than eating pure sugar. AVOID this product to protect your health.`;
  }

  return {
    category,
    color,
    emoji,
    message,
    detailMessage,
    percentageOfDailyLimit,
  };
}

// Get color classes based on health category
export function getHealthStyles(category: HealthCategory): {
  bg: string;
  bgLight: string;
  text: string;
  border: string;
  badge: string;
} {
  switch (category) {
    case HealthCategory.SAFE:
      return {
        bg: 'bg-emerald-500',
        bgLight: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-300',
        badge: 'bg-emerald-100 text-emerald-800',
      };
    case HealthCategory.MODERATE:
      return {
        bg: 'bg-amber-500',
        bgLight: 'bg-amber-50',
        text: 'text-amber-700',
        border: 'border-amber-300',
        badge: 'bg-amber-100 text-amber-800',
      };
    case HealthCategory.HARMFUL:
      return {
        bg: 'bg-red-500',
        bgLight: 'bg-red-50',
        text: 'text-red-700',
        border: 'border-red-300',
        badge: 'bg-red-100 text-red-800',
      };
    default:
      return {
        bg: 'bg-gray-500',
        bgLight: 'bg-gray-50',
        text: 'text-gray-700',
        border: 'border-gray-300',
        badge: 'bg-gray-100 text-gray-800',
      };
  }
}

// Convert grams to tablespoons
export function gramsToTablespoons(grams: number): number {
  return grams / GRAMS_PER_TABLESPOON;
}

// Convert tablespoons to grams
export function tablespoonsToGrams(tbsp: number): number {
  return tbsp * GRAMS_PER_TABLESPOON;
}

// Get the WHO daily limit info
export function getWHODailyLimitInfo() {
  return {
    maxGrams: WHO_DAILY_SUGAR_LIMIT_GRAMS,
    maxTablespoons: gramsToTablespoons(WHO_DAILY_SUGAR_LIMIT_GRAMS),
    maxTeaspoons: Math.round(WHO_DAILY_SUGAR_LIMIT_GRAMS / 4.2), // 4.2g per tsp
    description: 'WHO recommends adults consume no more than 25g (about 6 teaspoons or 1.7 tablespoons) of free sugars per day for optimal health.',
  };
}
