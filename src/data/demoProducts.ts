import { ProductInfo } from '../types';
import { analyzeSugar } from '../utils/sugarAnalyzer';

export interface DemoProduct {
  id: string;
  emoji: string;
  name: string;
  brand: string;
  category: string;
  packetWeight: number;
  sugarsPer100g: number;
  energyPer100g: number;
  fatPer100g: number;
  saltPer100g: number;
  fiberPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  funFact: string;
}

const GRAMS_PER_TABLESPOON = 15;

export const demoProducts: DemoProduct[] = [
  // ===== CHOCOLATES =====
  { id: 'dairy-milk', emoji: '🍫', name: 'Cadbury Dairy Milk', brand: 'Cadbury / Mondelez', category: 'Chocolate', packetWeight: 36, sugarsPer100g: 50.0, energyPer100g: 530, fatPer100g: 30.0, saltPer100g: 0.25, fiberPer100g: 3.5, proteinPer100g: 8.0, carbsPer100g: 54.0, funFact: 'Half of this bar is pure sugar!' },
  { id: 'dairy-milk-silk', emoji: '🍫', name: 'Cadbury Dairy Milk Silk', brand: 'Cadbury / Mondelez', category: 'Chocolate', packetWeight: 60, sugarsPer100g: 52.0, energyPer100g: 542, fatPer100g: 32.0, saltPer100g: 0.2, fiberPer100g: 3.0, proteinPer100g: 7.5, carbsPer100g: 55.0, funFact: 'Over half of Silk is sugar!' },
  { id: 'kitkat', emoji: '🍫', name: 'KitKat', brand: 'Nestlé', category: 'Chocolate', packetWeight: 37, sugarsPer100g: 49.0, energyPer100g: 518, fatPer100g: 27.0, saltPer100g: 0.2, fiberPer100g: 2.5, proteinPer100g: 7.5, carbsPer100g: 57.0, funFact: 'Nearly HALF is sugar!' },
  { id: '5star', emoji: '🍫', name: 'Cadbury 5 Star', brand: 'Cadbury / Mondelez', category: 'Chocolate', packetWeight: 40, sugarsPer100g: 56.0, energyPer100g: 478, fatPer100g: 22.0, saltPer100g: 0.2, fiberPer100g: 1.0, proteinPer100g: 4.5, carbsPer100g: 65.0, funFact: 'One of the highest sugar chocolates!' },
  { id: 'perk', emoji: '🍫', name: 'Cadbury Perk', brand: 'Cadbury / Mondelez', category: 'Chocolate', packetWeight: 25, sugarsPer100g: 53.0, energyPer100g: 510, fatPer100g: 27.0, saltPer100g: 0.2, fiberPer100g: 1.5, proteinPer100g: 5.5, carbsPer100g: 58.0, funFact: 'Tiny bar, big sugar hit!' },
  { id: 'gems', emoji: '🍬', name: 'Cadbury Gems', brand: 'Cadbury / Mondelez', category: 'Chocolate', packetWeight: 32, sugarsPer100g: 58.0, energyPer100g: 510, fatPer100g: 27.0, saltPer100g: 0.15, fiberPer100g: 1.0, proteinPer100g: 5.5, carbsPer100g: 60.0, funFact: 'Those colorful shells hide lots of sugar!' },
  { id: 'munch', emoji: '🍫', name: 'Nestlé Munch', brand: 'Nestlé', category: 'Chocolate', packetWeight: 22, sugarsPer100g: 54.0, energyPer100g: 515, fatPer100g: 28.0, saltPer100g: 0.15, fiberPer100g: 1.5, proteinPer100g: 6.0, carbsPer100g: 58.0, funFact: 'Crunchy wafer + 54% sugar!' },
  { id: 'snickers', emoji: '🍫', name: 'Snickers Bar', brand: 'Mars', category: 'Chocolate', packetWeight: 50, sugarsPer100g: 47.0, energyPer100g: 491, fatPer100g: 25.0, saltPer100g: 0.35, fiberPer100g: 2.0, proteinPer100g: 9.7, carbsPer100g: 54.0, funFact: 'Has protein but still 47% sugar!' },
  { id: 'ferrero', emoji: '🍫', name: 'Ferrero Rocher', brand: 'Ferrero', category: 'Chocolate', packetWeight: 37.5, sugarsPer100g: 48.0, energyPer100g: 577, fatPer100g: 38.0, saltPer100g: 0.1, fiberPer100g: 3.5, proteinPer100g: 8.0, carbsPer100g: 48.0, funFact: 'Premium = still 48% sugar!' },
  { id: 'milkybar', emoji: '🍫', name: 'Milkybar', brand: 'Nestlé', category: 'Chocolate', packetWeight: 25, sugarsPer100g: 55.0, energyPer100g: 550, fatPer100g: 33.0, saltPer100g: 0.15, fiberPer100g: 0.5, proteinPer100g: 7.0, carbsPer100g: 56.0, funFact: 'White chocolate = mostly sugar + fat' },
  { id: 'twix', emoji: '🍫', name: 'Twix', brand: 'Mars', category: 'Chocolate', packetWeight: 50, sugarsPer100g: 49.0, energyPer100g: 500, fatPer100g: 25.0, saltPer100g: 0.3, fiberPer100g: 1.5, proteinPer100g: 5.5, carbsPer100g: 60.0, funFact: 'Caramel + chocolate = double sugar!' },
  { id: 'dark-fantasy', emoji: '🍪', name: 'Sunfeast Dark Fantasy', brand: 'ITC', category: 'Cookies', packetWeight: 75, sugarsPer100g: 29.0, energyPer100g: 512, fatPer100g: 26.0, saltPer100g: 0.5, fiberPer100g: 1.5, proteinPer100g: 5.5, carbsPer100g: 64.0, funFact: 'Dark chocolate fantasy but 29% sugar!' },

  // ===== BISCUITS & COOKIES =====
  { id: 'parle-g', emoji: '🍪', name: 'Parle-G Biscuits', brand: 'Parle', category: 'Biscuits', packetWeight: 100, sugarsPer100g: 24.0, energyPer100g: 486, fatPer100g: 19.0, saltPer100g: 0.7, fiberPer100g: 2.0, proteinPer100g: 6.6, carbsPer100g: 70.0, funFact: "India's #1 biscuit packs 1.6 tbsp!" },
  { id: 'marie-gold', emoji: '🍪', name: 'Marie Gold Biscuits', brand: 'Britannia', category: 'Biscuits', packetWeight: 250, sugarsPer100g: 20.0, energyPer100g: 458, fatPer100g: 13.7, saltPer100g: 0.85, fiberPer100g: 2.5, proteinPer100g: 7.5, carbsPer100g: 72.0, funFact: 'Entire pack = 5.3 tbsp sugar!' },
  { id: 'good-day', emoji: '🍪', name: 'Good Day Butter Cookies', brand: 'Britannia', category: 'Cookies', packetWeight: 150, sugarsPer100g: 28.0, energyPer100g: 516, fatPer100g: 26.3, saltPer100g: 0.5, fiberPer100g: 1.5, proteinPer100g: 5.8, carbsPer100g: 63.0, funFact: '2.8 tbsp sugar in one pack!' },
  { id: 'bourbon', emoji: '🍪', name: 'Britannia Bourbon', brand: 'Britannia', category: 'Biscuits', packetWeight: 150, sugarsPer100g: 32.0, energyPer100g: 494, fatPer100g: 22.0, saltPer100g: 0.45, fiberPer100g: 1.8, proteinPer100g: 5.3, carbsPer100g: 66.0, funFact: 'Chocolate cream = 32% sugar!' },
  { id: 'hide-seek', emoji: '🍪', name: 'Hide & Seek Cookies', brand: 'Parle', category: 'Cookies', packetWeight: 120, sugarsPer100g: 30.0, energyPer100g: 510, fatPer100g: 25.0, saltPer100g: 0.4, fiberPer100g: 1.2, proteinPer100g: 5.5, carbsPer100g: 65.0, funFact: 'Choco-chip but 30% sugar!' },
  { id: 'monaco', emoji: '🍪', name: 'Parle Monaco', brand: 'Parle', category: 'Biscuits', packetWeight: 100, sugarsPer100g: 4.0, energyPer100g: 470, fatPer100g: 18.0, saltPer100g: 1.5, fiberPer100g: 2.5, proteinPer100g: 8.0, carbsPer100g: 68.0, funFact: 'Low sugar! One of the safer biscuits.' },
  { id: 'nutrichoice', emoji: '🍪', name: 'NutriChoice Digestive', brand: 'Britannia', category: 'Biscuits', packetWeight: 100, sugarsPer100g: 17.0, energyPer100g: 460, fatPer100g: 17.0, saltPer100g: 0.8, fiberPer100g: 5.0, proteinPer100g: 8.0, carbsPer100g: 66.0, funFact: '"Healthy" but still 17% sugar!' },
  { id: 'krackjack', emoji: '🍪', name: 'Parle KrackJack', brand: 'Parle', category: 'Biscuits', packetWeight: 75, sugarsPer100g: 15.0, energyPer100g: 480, fatPer100g: 20.0, saltPer100g: 0.8, fiberPer100g: 2.0, proteinPer100g: 7.0, carbsPer100g: 67.0, funFact: 'Sweet & salty but moderate sugar.' },
  { id: 'oreo', emoji: '🍪', name: 'Oreo Cookies', brand: 'Mondelez', category: 'Cookies', packetWeight: 120, sugarsPer100g: 35.0, energyPer100g: 480, fatPer100g: 20.0, saltPer100g: 0.6, fiberPer100g: 2.0, proteinPer100g: 5.0, carbsPer100g: 70.0, funFact: '4.2 tbsp sugar in one pack!' },
  { id: 'moms-magic', emoji: '🍪', name: 'Moms Magic Cookies', brand: 'ITC', category: 'Cookies', packetWeight: 100, sugarsPer100g: 22.0, energyPer100g: 490, fatPer100g: 22.0, saltPer100g: 0.5, fiberPer100g: 2.5, proteinPer100g: 6.0, carbsPer100g: 66.0, funFact: 'Magic cookies with 22% sugar!' },

  // ===== CHIPS & SNACKS =====
  { id: 'lays-classic', emoji: '🥔', name: 'Lays Classic Salted', brand: 'Lays / PepsiCo', category: 'Chips', packetWeight: 52, sugarsPer100g: 0.7, energyPer100g: 536, fatPer100g: 33.0, saltPer100g: 1.5, fiberPer100g: 4.5, proteinPer100g: 7.0, carbsPer100g: 53.0, funFact: 'Almost zero sugar! But high fat.' },
  { id: 'lays-masala', emoji: '🥔', name: 'Lays Magic Masala', brand: 'Lays / PepsiCo', category: 'Chips', packetWeight: 52, sugarsPer100g: 2.8, energyPer100g: 530, fatPer100g: 32.0, saltPer100g: 1.8, fiberPer100g: 4.2, proteinPer100g: 7.2, carbsPer100g: 52.0, funFact: 'Low sugar, masala flavor!' },
  { id: 'uncle-chipps', emoji: '🥔', name: 'Uncle Chipps', brand: 'ITC', category: 'Chips', packetWeight: 30, sugarsPer100g: 1.5, energyPer100g: 530, fatPer100g: 33.0, saltPer100g: 1.6, fiberPer100g: 4.0, proteinPer100g: 7.0, carbsPer100g: 52.0, funFact: 'Classic chips, very low sugar!' },
  { id: 'kurkure', emoji: '🌶️', name: 'Kurkure Masala Munch', brand: 'PepsiCo', category: 'Snacks', packetWeight: 75, sugarsPer100g: 3.0, energyPer100g: 540, fatPer100g: 32.0, saltPer100g: 2.0, fiberPer100g: 3.0, proteinPer100g: 6.0, carbsPer100g: 56.0, funFact: 'Low sugar but high fat & salt.' },
  { id: 'bingo-mad-angles', emoji: '🌶️', name: 'Bingo! Mad Angles', brand: 'ITC Bingo', category: 'Snacks', packetWeight: 72, sugarsPer100g: 2.0, energyPer100g: 520, fatPer100g: 31.0, saltPer100g: 1.7, fiberPer100g: 4.5, proteinPer100g: 7.0, carbsPer100g: 54.0, funFact: 'Triangle chips, low sugar!' },
  { id: 'bingo-tedhe-medhe', emoji: '🌶️', name: 'Bingo! Tedhe Medhe', brand: 'ITC Bingo', category: 'Snacks', packetWeight: 70, sugarsPer100g: 2.5, energyPer100g: 515, fatPer100g: 30.0, saltPer100g: 1.8, fiberPer100g: 5.0, proteinPer100g: 6.5, carbsPer100g: 55.0, funFact: 'Croissant shape, low sugar.' },
  { id: 'pringles', emoji: '🥔', name: 'Pringles Original', brand: 'Kellogg\'s', category: 'Chips', packetWeight: 110, sugarsPer100g: 1.0, energyPer100g: 530, fatPer100g: 33.0, saltPer100g: 1.2, fiberPer100g: 3.0, proteinPer100g: 3.5, carbsPer100g: 54.0, funFact: 'Once you pop, sugar is low!' },

  // ===== NOODLES =====
  { id: 'maggi', emoji: '🍜', name: 'Maggi 2-Minute Noodles', brand: 'Nestlé', category: 'Noodles', packetWeight: 70, sugarsPer100g: 2.8, energyPer100g: 443, fatPer100g: 16.3, saltPer100g: 3.5, fiberPer100g: 3.1, proteinPer100g: 10.1, carbsPer100g: 61.0, funFact: 'Low sugar! But very high salt.' },
  { id: 'yippee', emoji: '🍜', name: 'Yippee! Magic Masala', brand: 'ITC', category: 'Noodles', packetWeight: 70, sugarsPer100g: 3.5, energyPer100g: 435, fatPer100g: 15.0, saltPer100g: 3.3, fiberPer100g: 3.5, proteinPer100g: 10.0, carbsPer100g: 62.0, funFact: 'Similar to Maggi, low sugar.' },
  { id: 'top-ramen', emoji: '🍜', name: 'Top Ramen Curry', brand: 'Indo Nissin', category: 'Noodles', packetWeight: 70, sugarsPer100g: 3.0, energyPer100g: 440, fatPer100g: 17.0, saltPer100g: 3.0, fiberPer100g: 2.5, proteinPer100g: 9.5, carbsPer100g: 60.0, funFact: 'Curry noodles, low sugar.' },
  { id: 'cup-noodle', emoji: '🍜', name: 'Cup Noodles Masala', brand: 'Indo Nissin', category: 'Noodles', packetWeight: 65, sugarsPer100g: 2.5, energyPer100g: 435, fatPer100g: 16.0, saltPer100g: 3.2, fiberPer100g: 3.0, proteinPer100g: 9.0, carbsPer100g: 60.0, funFact: 'Instant cup, low sugar.' },

  // ===== DRINKS - PAPER BOAT =====
  { id: 'paper-boat-aco', emoji: '🧃', name: 'Paper Boat Aam Panna', brand: 'Paper Boat', category: 'Drink', packetWeight: 200, sugarsPer100g: 12.0, energyPer100g: 48, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 12.0, funFact: 'Traditional drink, 1.6 tbsp sugar!' },
  { id: 'paper-boat-jaljeera', emoji: '🧃', name: 'Paper Boat Jaljeera', brand: 'Paper Boat', category: 'Drink', packetWeight: 200, sugarsPer100g: 7.0, energyPer100g: 28, fatPer100g: 0.0, saltPer100g: 0.3, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 7.0, funFact: 'Jaljeera has less sugar than others!' },
  { id: 'paper-boat-guava', emoji: '🧃', name: 'Paper Boat Guava Drink', brand: 'Paper Boat', category: 'Drink', packetWeight: 200, sugarsPer100g: 11.0, energyPer100g: 44, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 11.0, funFact: 'Tastes natural but 1.5 tbsp sugar!' },
  { id: 'paper-boat-apple', emoji: '🧃', name: 'Paper Boat Apple Juice', brand: 'Paper Boat', category: 'Drink', packetWeight: 200, sugarsPer100g: 11.5, energyPer100g: 46, fatPer100g: 0.0, saltPer100g: 0.01, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 11.5, funFact: '"Natural" but still high sugar!' },
  { id: 'paper-boat-mango', emoji: '🧃', name: 'Paper Boat Mango Drink', brand: 'Paper Boat', category: 'Drink', packetWeight: 200, sugarsPer100g: 12.5, energyPer100g: 50, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 12.5, funFact: 'Mango drink = 1.7 tbsp sugar!' },

  // ===== DRINKS - SOFT DRINKS =====
  { id: 'coca-cola', emoji: '🥤', name: 'Coca Cola (300ml)', brand: 'Coca Cola', category: 'Soft Drink', packetWeight: 300, sugarsPer100g: 10.6, energyPer100g: 42, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 10.6, funFact: '2.1 tbsp sugar in one bottle!' },
  { id: 'pepsi', emoji: '🥤', name: 'Pepsi (300ml)', brand: 'PepsiCo', category: 'Soft Drink', packetWeight: 300, sugarsPer100g: 11.0, energyPer100g: 44, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 11.0, funFact: '2.2 tbsp sugar per bottle!' },
  { id: 'thums-up', emoji: '🥤', name: 'Thums Up (300ml)', brand: 'Coca Cola', category: 'Soft Drink', packetWeight: 300, sugarsPer100g: 10.5, energyPer100g: 42, fatPer100g: 0.0, saltPer100g: 0.03, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 10.5, funFact: '"Strong" taste, same sugar!' },
  { id: 'sprite', emoji: '🥤', name: 'Sprite (300ml)', brand: 'Coca Cola', category: 'Soft Drink', packetWeight: 300, sugarsPer100g: 10.0, energyPer100g: 40, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 10.0, funFact: 'Clear doesn\'t mean less sugar!' },
  { id: 'frooti', emoji: '🧃', name: 'Frooti Mango (200ml)', brand: 'Parle Agro', category: 'Drink', packetWeight: 200, sugarsPer100g: 12.0, energyPer100g: 48, fatPer100g: 0.0, saltPer100g: 0.05, fiberPer100g: 0.0, proteinPer100g: 0.2, carbsPer100g: 12.0, funFact: '1.6 tbsp sugar in tiny pack!' },
  { id: 'real-mango', emoji: '🧃', name: 'Real Mango Juice (1L)', brand: 'Dabur', category: 'Drink', packetWeight: 200, sugarsPer100g: 11.5, energyPer100g: 46, fatPer100g: 0.0, saltPer100g: 0.03, fiberPer100g: 0.2, proteinPer100g: 0.3, carbsPer100g: 11.5, funFact: '"Real" juice = still added sugar!' },
  { id: 'tropicana', emoji: '🧃', name: 'Tropicana Orange (200ml)', brand: 'PepsiCo', category: 'Drink', packetWeight: 200, sugarsPer100g: 9.5, energyPer100g: 38, fatPer100g: 0.0, saltPer100g: 0.02, fiberPer100g: 0.2, proteinPer100g: 0.5, carbsPer100g: 9.5, funFact: 'Better than cola but still sugary!' },
  { id: 'redbull', emoji: '⚡', name: 'Red Bull (250ml)', brand: 'Red Bull', category: 'Energy Drink', packetWeight: 250, sugarsPer100g: 11.0, energyPer100g: 45, fatPer100g: 0.0, saltPer100g: 0.1, fiberPer100g: 0.0, proteinPer100g: 0.5, carbsPer100g: 11.0, funFact: '1.8 tbsp sugar + caffeine!' },
  { id: 'sting', emoji: '⚡', name: 'Sting Energy (250ml)', brand: 'PepsiCo', category: 'Energy Drink', packetWeight: 250, sugarsPer100g: 11.5, energyPer100g: 46, fatPer100g: 0.0, saltPer100g: 0.1, fiberPer100g: 0.0, proteinPer100g: 0.0, carbsPer100g: 11.5, funFact: 'Cheap energy = 1.9 tbsp sugar!' },
  { id: 'paper-boat-coconut', emoji: '🧃', name: 'Paper Boat Coconut Water', brand: 'Paper Boat', category: 'Drink', packetWeight: 200, sugarsPer100g: 4.5, energyPer100g: 18, fatPer100g: 0.0, saltPer100g: 0.05, fiberPer100g: 0.0, proteinPer100g: 0.3, carbsPer100g: 4.5, funFact: 'One of the lowest sugar drinks!' },

  // ===== ICE CREAM - DINSHAW =====
  { id: 'dinshaw-vanilla', emoji: '🍦', name: 'Dinshaw\'s Vanilla', brand: 'Dinshaw\'s', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 22.0, energyPer100g: 207, fatPer100g: 11.0, saltPer100g: 0.1, fiberPer100g: 0.0, proteinPer100g: 3.5, carbsPer100g: 24.0, funFact: 'Nagpur\'s favorite = 22% sugar!' },
  { id: 'dinshaw-choco', emoji: '🍦', name: 'Dinshaw\'s Chocolate', brand: 'Dinshaw\'s', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 24.0, energyPer100g: 225, fatPer100g: 12.0, saltPer100g: 0.1, fiberPer100g: 0.5, proteinPer100g: 3.5, carbsPer100g: 26.0, funFact: 'Choco flavor = 24% sugar!' },
  { id: 'dinshaw-butter', emoji: '🍦', name: 'Dinshaw\'s Butterscotch', brand: 'Dinshaw\'s', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 23.0, energyPer100g: 215, fatPer100g: 11.5, saltPer100g: 0.1, fiberPer100g: 0.0, proteinPer100g: 3.5, carbsPer100g: 25.0, funFact: 'Butterscotch crunch + sugar!' },
  { id: 'dinshaw-mango', emoji: '🍦', name: 'Dinshaw\'s Mango', brand: 'Dinshaw\'s', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 21.0, energyPer100g: 195, fatPer100g: 9.0, saltPer100g: 0.08, fiberPer100g: 0.2, proteinPer100g: 3.0, carbsPer100g: 28.0, funFact: 'Mango ice cream = moderate sugar.' },

  // ===== ICE CREAM - AMUL =====
  { id: 'amul-vanilla', emoji: '🍦', name: 'Amul Vanilla Ice Cream', brand: 'Amul', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 21.0, energyPer100g: 200, fatPer100g: 10.5, saltPer100g: 0.08, fiberPer100g: 0.0, proteinPer100g: 3.5, carbsPer100g: 23.0, funFact: 'India\'s trusted brand, 21% sugar!' },
  { id: 'amul-choco', emoji: '🍦', name: 'Amul Chocolate Ice Cream', brand: 'Amul', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 23.0, energyPer100g: 215, fatPer100g: 11.0, saltPer100g: 0.1, fiberPer100g: 0.5, proteinPer100g: 3.5, carbsPer100g: 25.0, funFact: 'Chocolate flavor adds more sugar!' },
  { id: 'amul-cone', emoji: '🍦', name: 'Amul Ice Cream Cone', brand: 'Amul', category: 'Ice Cream', packetWeight: 90, sugarsPer100g: 20.0, energyPer100g: 230, fatPer100g: 12.0, saltPer100g: 0.15, fiberPer100g: 1.0, proteinPer100g: 4.0, carbsPer100g: 25.0, funFact: 'Cone adds crunch + sugar!' },
  { id: 'kwality-walls', emoji: '🍦', name: 'Kwality Wall\'s Cornetto', brand: 'HUL', category: 'Ice Cream', packetWeight: 110, sugarsPer100g: 22.0, energyPer100g: 230, fatPer100g: 13.0, saltPer100g: 0.1, fiberPer100g: 0.8, proteinPer100g: 3.5, carbsPer100g: 25.0, funFact: 'That cone = 1.6 tbsp sugar!' },
  { id: 'mother-dairy', emoji: '🍦', name: 'Mother Dairy Ice Cream', brand: 'Mother Dairy', category: 'Ice Cream', packetWeight: 100, sugarsPer100g: 20.0, energyPer100g: 195, fatPer100g: 10.0, saltPer100g: 0.08, fiberPer100g: 0.0, proteinPer100g: 3.5, carbsPer100g: 22.0, funFact: 'Delhi\'s favorite dairy treat!' },

  // ===== HEALTH DRINKS =====
  { id: 'bournvita', emoji: '🥛', name: 'Bournvita (per serving)', brand: 'Mondelez', category: 'Health Drink', packetWeight: 20, sugarsPer100g: 46.0, energyPer100g: 380, fatPer100g: 8.0, saltPer100g: 0.4, fiberPer100g: 0.0, proteinPer100g: 12.0, carbsPer100g: 72.0, funFact: '"Health drink" = 46% sugar!' },
  { id: 'horlicks', emoji: '🥛', name: 'Horlicks Classic Malt', brand: 'HUL', category: 'Health Drink', packetWeight: 27, sugarsPer100g: 42.0, energyPer100g: 370, fatPer100g: 7.0, saltPer100g: 0.5, fiberPer100g: 1.5, proteinPer100g: 13.0, carbsPer100g: 70.0, funFact: '42% sugar in "health" drink!' },
  { id: 'complan', emoji: '🥛', name: 'Complan Royale Chocolate', brand: 'Zydus', category: 'Health Drink', packetWeight: 20, sugarsPer100g: 44.0, energyPer100g: 385, fatPer100g: 8.5, saltPer100g: 0.45, fiberPer100g: 1.0, proteinPer100g: 16.0, carbsPer100g: 65.0, funFact: 'High protein but 44% sugar!' },
  { id: 'boost', emoji: '🥛', name: 'Boost Chocolate', brand: 'HUL', category: 'Health Drink', packetWeight: 20, sugarsPer100g: 45.0, energyPer100g: 388, fatPer100g: 7.5, saltPer100g: 0.4, fiberPer100g: 1.0, proteinPer100g: 11.0, carbsPer100g: 72.0, funFact: 'Stamina booster = 45% sugar!' },

  // ===== DAIRY / YOGURT =====
  { id: 'amul-flavoured', emoji: '🥛', name: 'Amul Flavoured Milk', brand: 'Amul', category: 'Dairy', packetWeight: 200, sugarsPer100g: 8.0, energyPer100g: 62, fatPer100g: 1.5, saltPer100g: 0.08, fiberPer100g: 0.0, proteinPer100g: 3.2, carbsPer100g: 9.5, funFact: '1 tbsp sugar per 200ml bottle!' },
  { id: 'epigamia', emoji: '🥛', name: 'Epigamia Greek Yogurt', brand: 'Drums Food', category: 'Dairy', packetWeight: 90, sugarsPer100g: 12.0, energyPer100g: 105, fatPer100g: 3.5, saltPer100g: 0.05, fiberPer100g: 0.0, proteinPer100g: 8.0, carbsPer100g: 12.0, funFact: 'Greek yogurt but flavoured = sugar!' },
  { id: 'mishti-doi', emoji: '🥛', name: 'Mother Dairy Mishti Doi', brand: 'Mother Dairy', category: 'Dairy', packetWeight: 100, sugarsPer100g: 15.0, energyPer100g: 130, fatPer100g: 4.0, saltPer100g: 0.05, fiberPer100g: 0.0, proteinPer100g: 4.0, carbsPer100g: 18.0, funFact: 'Sweet yogurt = 1 tbsp sugar!' },

  // ===== NAMKEEN =====
  { id: 'haldiram-km', emoji: '🥜', name: 'Haldiram\'s Khatta Meetha', brand: 'Haldiram\'s', category: 'Namkeen', packetWeight: 200, sugarsPer100g: 12.0, energyPer100g: 490, fatPer100g: 24.0, saltPer100g: 1.5, fiberPer100g: 4.0, proteinPer100g: 10.0, carbsPer100g: 58.0, funFact: '"Meetha" = sweet = sugar!' },
  { id: 'haldiram-bhujia', emoji: '🥜', name: 'Haldiram\'s Aloo Bhujia', brand: 'Haldiram\'s', category: 'Namkeen', packetWeight: 200, sugarsPer100g: 2.0, energyPer100g: 540, fatPer100g: 34.0, saltPer100g: 2.2, fiberPer100g: 5.0, proteinPer100g: 12.0, carbsPer100g: 45.0, funFact: 'Low sugar but heavy fat & salt.' },
  { id: 'haldiram-moong', emoji: '🥜', name: 'Haldiram\'s Moong Dal', brand: 'Haldiram\'s', category: 'Namkeen', packetWeight: 200, sugarsPer100g: 1.5, energyPer100g: 520, fatPer100g: 33.0, saltPer100g: 2.0, fiberPer100g: 7.0, proteinPer100g: 14.0, carbsPer100g: 42.0, funFact: 'High protein, very low sugar!' },

  // ===== BREAKFAST / CEREAL =====
  { id: 'cornflakes', emoji: '🥣', name: 'Kellogg\'s Corn Flakes', brand: 'Kellogg\'s', category: 'Cereal', packetWeight: 30, sugarsPer100g: 8.0, energyPer100g: 360, fatPer100g: 0.5, saltPer100g: 0.7, fiberPer100g: 3.0, proteinPer100g: 7.0, carbsPer100g: 84.0, funFact: 'Looks healthy but add milk sugar too!' },
  { id: 'chocos', emoji: '🥣', name: 'Kellogg\'s Chocos', brand: 'Kellogg\'s', category: 'Cereal', packetWeight: 30, sugarsPer100g: 22.0, energyPer100g: 400, fatPer100g: 5.0, saltPer100g: 0.5, fiberPer100g: 3.0, proteinPer100g: 6.0, carbsPer100g: 80.0, funFact: 'Kids cereal = 22% sugar!' },
  { id: 'muesli', emoji: '🥣', name: 'Bagrry\'s Muesli', brand: 'Bagrry\'s', category: 'Cereal', packetWeight: 50, sugarsPer100g: 14.0, energyPer100g: 380, fatPer100g: 8.0, saltPer100g: 0.15, fiberPer100g: 8.0, proteinPer100g: 11.0, carbsPer100g: 62.0, funFact: '"Healthy" muesli still has sugar!' },

  // ===== SPREADS & OTHERS =====
  { id: 'nutella', emoji: '🍫', name: 'Nutella (15g serving)', brand: 'Ferrero', category: 'Spread', packetWeight: 15, sugarsPer100g: 56.3, energyPer100g: 539, fatPer100g: 30.9, saltPer100g: 0.1, fiberPer100g: 3.4, proteinPer100g: 6.4, carbsPer100g: 57.5, funFact: '56% sugar! That\'s 3.7 tbsp per 100g!' },
  { id: 'ketchup', emoji: '🍅', name: 'Maggi Tomato Ketchup', brand: 'Nestlé', category: 'Sauce', packetWeight: 15, sugarsPer100g: 26.0, energyPer100g: 108, fatPer100g: 0.1, saltPer100g: 2.2, fiberPer100g: 1.0, proteinPer100g: 2.0, carbsPer100g: 25.0, funFact: 'Ketchup is 26% sugar!' },
];

export function getDemoProductInfo(product: DemoProduct): ProductInfo {
  const totalSugarsGrams = (product.sugarsPer100g * product.packetWeight) / 100;
  const totalSugarsTablespoons = totalSugarsGrams / GRAMS_PER_TABLESPOON;

  const nutrition = {
    sugarsPer100g: product.sugarsPer100g,
    totalSugarsGrams: Math.round(totalSugarsGrams * 10) / 10,
    totalSugarsTablespoons: Math.round(totalSugarsTablespoons * 100) / 100,
    packetWeight: product.packetWeight,
    energyPer100g: product.energyPer100g,
    fatPer100g: product.fatPer100g,
    saltPer100g: product.saltPer100g,
    fiberPer100g: product.fiberPer100g,
    proteinPer100g: product.proteinPer100g,
    carbsPer100g: product.carbsPer100g,
  };

  const analysis = analyzeSugar(nutrition.sugarsPer100g, nutrition.totalSugarsGrams);

  return {
    barcode: '',
    name: product.name,
    brand: product.brand,
    imageUrl: '',
    nutrition,
    analysis,
    category: product.category,
    found: true,
  };
}

export const demoCategories = [
  { id: 'all', label: 'All', emoji: '🛒' },
  { id: 'Chocolate', label: 'Chocolate', emoji: '🍫' },
  { id: 'Biscuits', label: 'Biscuits', emoji: '🍪' },
  { id: 'Cookies', label: 'Cookies', emoji: '🍪' },
  { id: 'Chips', label: 'Chips', emoji: '🥔' },
  { id: 'Snacks', label: 'Snacks', emoji: '🌶️' },
  { id: 'Noodles', label: 'Noodles', emoji: '🍜' },
  { id: 'Ice Cream', label: 'Ice Cream', emoji: '🍦' },
  { id: 'Drink', label: 'Drinks', emoji: '🧃' },
  { id: 'Soft Drink', label: 'Soft Drinks', emoji: '🥤' },
  { id: 'Energy Drink', label: 'Energy', emoji: '⚡' },
  { id: 'Namkeen', label: 'Namkeen', emoji: '🥜' },
  { id: 'Health Drink', label: 'Health Drinks', emoji: '🥛' },
  { id: 'Dairy', label: 'Dairy', emoji: '🥛' },
  { id: 'Cereal', label: 'Cereal', emoji: '🥣' },
  { id: 'Spread', label: 'Spreads', emoji: '🍫' },
  { id: 'Sauce', label: 'Sauces', emoji: '🍅' },
];