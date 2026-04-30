import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount) + ' $KIND';
}

export const SKILL_TAGS = [
  '#Plumbing',
  '#IKEA_Assembly',
  '#WiFi_Setup',
  '#Electrical',
  '#Tech_Support',
  '#Cleaning',
  '#Gardening',
  '#Painting'
];
