import {
  BusFront,
  Clapperboard,
  HeartPulse,
  House,
  Lightbulb,
  Package,
  ShoppingBag,
  ShoppingCart,
  Utensils,
} from 'lucide-react';

// Add or rename categories here. Keep each id stable: saved expenses use it.
// `color` is the icon and `tint` is the tile behind it.
export const CATEGORIES = [
  { id: 'food', label: 'Food & dining', Icon: Utensils, color: '#b4470f', tint: '#fdebe0' },
  { id: 'groceries', label: 'Groceries', Icon: ShoppingCart, color: '#2f7327', tint: '#e5f3e1' },
  { id: 'transport', label: 'Transport', Icon: BusFront, color: '#1c62b0', tint: '#e2eefb' },
  { id: 'housing', label: 'Housing', Icon: House, color: '#6a4bb3', tint: '#eee9fa' },
  { id: 'bills', label: 'Bills & utilities', Icon: Lightbulb, color: '#855c00', tint: '#fbf0cf' },
  { id: 'shopping', label: 'Shopping', Icon: ShoppingBag, color: '#b02a72', tint: '#fce6f1' },
  { id: 'health', label: 'Health', Icon: HeartPulse, color: '#bb2d35', tint: '#fde6e7' },
  { id: 'entertainment', label: 'Entertainment', Icon: Clapperboard, color: '#0c6f7c', tint: '#dcf2f4' },
  { id: 'other', label: 'Other', Icon: Package, color: '#53605b', tint: '#e8edeb' },
];

export const getCategory = (id) =>
  CATEGORIES.find((category) => category.id === id) ?? CATEGORIES.at(-1);
