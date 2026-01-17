import { 
  Utensils, ShoppingCart, Zap, ShoppingBag, Fuel, Home, Stethoscope, 
  Film, Plane, Sparkles, GraduationCap, Gift, TrendingUp, 
  ShieldAlert, Wrench, Briefcase, Smartphone, Repeat, 
  MoreHorizontal, Car, Dumbbell, Dog, Wifi, Book, 
  Gamepad, Landmark, Shirt, Coins
} from 'lucide-react';

export const categories = [
  // Essentials
  { label: 'Food & Dining', icon: Utensils, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { label: 'Groceries', icon: ShoppingCart, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { label: 'Utilities', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Rent', icon: Home, color: 'text-teal-500', bg: 'bg-teal-500/10' },
  { label: 'Fuel', icon: Fuel, color: 'text-red-500', bg: 'bg-red-500/10' },
  { label: 'Transport', icon: Car, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  
  // Income / Funds
  { label: 'Pocket Money', icon: Coins, color: 'text-green-400', bg: 'bg-green-400/10' },

  // Lifestyle
  // FIXED: Changed from faint cyan to vivid Sky Blue for better visibility
  { label: 'Travel', icon: Plane, color: 'text-sky-500', bg: 'bg-sky-500/10' },
  
  { label: 'Shopping', icon: ShoppingBag, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  { label: 'Entertainment', icon: Film, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Personal Care', icon: Sparkles, color: 'text-fuchsia-500', bg: 'bg-fuchsia-500/10' },
  { label: 'Fitness', icon: Dumbbell, color: 'text-lime-500', bg: 'bg-lime-500/10' },
  { label: 'Pets', icon: Dog, color: 'text-orange-400', bg: 'bg-orange-400/10' },

  // Services
  { label: 'Medical', icon: Stethoscope, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { label: 'Education', icon: GraduationCap, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  { label: 'Insurance', icon: ShieldAlert, color: 'text-blue-600', bg: 'bg-blue-600/10' },
  { label: 'Repairs', icon: Wrench, color: 'text-stone-500', bg: 'bg-stone-500/10' },
  { label: 'Internet', icon: Wifi, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },

  // Work & Tech
  { label: 'Office', icon: Briefcase, color: 'text-slate-500', bg: 'bg-slate-500/10' },
  { label: 'Electronics', icon: Smartphone, color: 'text-zinc-500', bg: 'bg-zinc-500/10' },
  { label: 'Subscriptions', icon: Repeat, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  
  // Financial
  { label: 'Investments', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { label: 'Taxes', icon: Landmark, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { label: 'Gifts', icon: Gift, color: 'text-pink-400', bg: 'bg-pink-400/10' },
  
  // Others
  { label: 'Clothing', icon: Shirt, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
  { label: 'Books', icon: Book, color: 'text-amber-700', bg: 'bg-amber-700/10' },
  { label: 'Gaming', icon: Gamepad, color: 'text-purple-600', bg: 'bg-purple-600/10' },
  { label: 'Others', icon: MoreHorizontal, color: 'text-gray-500', bg: 'bg-gray-500/10' },
];

export const getCategoryIcon = (label) => {
  const category = categories.find(c => c.label === label) || categories[categories.length - 1]; 
  return category;
};