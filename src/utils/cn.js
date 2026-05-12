import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Install: npm install clsx tailwind-merge (already in deps via tailwindcss)
// Merges Tailwind classes safely without duplicates
export const cn = (...inputs) => twMerge(clsx(inputs));
