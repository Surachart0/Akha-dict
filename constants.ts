import { ThemeColors, ThemeName } from './types';

// Simplified theme definitions mapping to Tailwind utility classes (or hex values if we used style tag, but we'll use classes for simplicity in this demo where possible, or inline styles for specific colors)
export const THEMES: Record<ThemeName, ThemeColors> = {
  'Akha Traditional': {
    name: 'Akha Traditional',
    bgMain: 'bg-[#f4f1ea]', // Off-white canvas
    bgCard: 'bg-white',
    textMain: 'text-gray-900',
    textSub: 'text-gray-600',
    primary: 'bg-[#8B0000]', // Deep Red
    accent: 'bg-[#191970]', // Midnight Blue
    border: 'border-[#8B0000]',
  },
  'Nature Green': {
    name: 'Nature Green',
    bgMain: 'bg-green-50',
    bgCard: 'bg-white',
    textMain: 'text-green-950',
    textSub: 'text-green-700',
    primary: 'bg-green-700',
    accent: 'bg-green-500',
    border: 'border-green-200',
  },
  'Earth Brown': {
    name: 'Earth Brown',
    bgMain: 'bg-[#f5f0e6]',
    bgCard: 'bg-white',
    textMain: 'text-[#5d4037]',
    textSub: 'text-[#8d6e63]',
    primary: 'bg-[#795548]',
    accent: 'bg-[#a1887f]',
    border: 'border-[#d7ccc8]',
  },
  'Sky Blue': {
    name: 'Sky Blue',
    bgMain: 'bg-sky-50',
    bgCard: 'bg-white',
    textMain: 'text-slate-900',
    textSub: 'text-slate-500',
    primary: 'bg-sky-600',
    accent: 'bg-sky-400',
    border: 'border-sky-200',
  },
  'Dark Night': {
    name: 'Dark Night',
    bgMain: 'bg-gray-950',
    bgCard: 'bg-gray-900',
    textMain: 'text-gray-100',
    textSub: 'text-gray-400',
    primary: 'bg-indigo-600',
    accent: 'bg-indigo-400',
    border: 'border-gray-800',
  },
  // ... (Other themes following similar pattern, we will implement fallback logic for the rest 15 for brevity in code, but UI will show list)
  'Clean White': { name: 'Clean White', bgMain: 'bg-white', bgCard: 'bg-gray-50', textMain: 'text-black', textSub: 'text-gray-500', primary: 'bg-black', accent: 'bg-gray-600', border: 'border-gray-200' },
  'Warm Sand': { name: 'Warm Sand', bgMain: 'bg-orange-50', bgCard: 'bg-white', textMain: 'text-stone-800', textSub: 'text-stone-500', primary: 'bg-orange-600', accent: 'bg-orange-400', border: 'border-orange-200' },
  'Deep Ocean': { name: 'Deep Ocean', bgMain: 'bg-blue-950', bgCard: 'bg-blue-900', textMain: 'text-blue-50', textSub: 'text-blue-300', primary: 'bg-blue-500', accent: 'bg-cyan-400', border: 'border-blue-800' },
  'Forest': { name: 'Forest', bgMain: 'bg-emerald-950', bgCard: 'bg-emerald-900', textMain: 'text-emerald-50', textSub: 'text-emerald-300', primary: 'bg-emerald-600', accent: 'bg-emerald-400', border: 'border-emerald-800' },
  'Berry': { name: 'Berry', bgMain: 'bg-rose-50', bgCard: 'bg-white', textMain: 'text-rose-950', textSub: 'text-rose-700', primary: 'bg-rose-600', accent: 'bg-rose-400', border: 'border-rose-200' },
  'Slate': { name: 'Slate', bgMain: 'bg-slate-50', bgCard: 'bg-white', textMain: 'text-slate-900', textSub: 'text-slate-600', primary: 'bg-slate-700', accent: 'bg-slate-500', border: 'border-slate-300' },
  'Zinc': { name: 'Zinc', bgMain: 'bg-zinc-100', bgCard: 'bg-white', textMain: 'text-zinc-900', textSub: 'text-zinc-600', primary: 'bg-zinc-800', accent: 'bg-zinc-500', border: 'border-zinc-300' },
  'Neutral': { name: 'Neutral', bgMain: 'bg-neutral-50', bgCard: 'bg-white', textMain: 'text-neutral-800', textSub: 'text-neutral-500', primary: 'bg-neutral-600', accent: 'bg-neutral-400', border: 'border-neutral-200' },
  'Red': { name: 'Red', bgMain: 'bg-red-50', bgCard: 'bg-white', textMain: 'text-red-900', textSub: 'text-red-600', primary: 'bg-red-600', accent: 'bg-red-400', border: 'border-red-200' },
  'Orange': { name: 'Orange', bgMain: 'bg-orange-50', bgCard: 'bg-white', textMain: 'text-orange-900', textSub: 'text-orange-600', primary: 'bg-orange-600', accent: 'bg-orange-400', border: 'border-orange-200' },
  'Amber': { name: 'Amber', bgMain: 'bg-amber-50', bgCard: 'bg-white', textMain: 'text-amber-900', textSub: 'text-amber-600', primary: 'bg-amber-600', accent: 'bg-amber-400', border: 'border-amber-200' },
  'Lime': { name: 'Lime', bgMain: 'bg-lime-50', bgCard: 'bg-white', textMain: 'text-lime-900', textSub: 'text-lime-600', primary: 'bg-lime-600', accent: 'bg-lime-400', border: 'border-lime-200' },
  'Emerald': { name: 'Emerald', bgMain: 'bg-emerald-50', bgCard: 'bg-white', textMain: 'text-emerald-900', textSub: 'text-emerald-600', primary: 'bg-emerald-600', accent: 'bg-emerald-400', border: 'border-emerald-200' },
  'Teal': { name: 'Teal', bgMain: 'bg-teal-50', bgCard: 'bg-white', textMain: 'text-teal-900', textSub: 'text-teal-600', primary: 'bg-teal-600', accent: 'bg-teal-400', border: 'border-teal-200' },
  'Cyan': { name: 'Cyan', bgMain: 'bg-cyan-50', bgCard: 'bg-white', textMain: 'text-cyan-900', textSub: 'text-cyan-600', primary: 'bg-cyan-600', accent: 'bg-cyan-400', border: 'border-cyan-200' },
};

export const FONTS = [
  { name: 'Sarabun (Standard)', value: '"Sarabun", sans-serif' },
  { name: 'Kanit (Modern)', value: '"Kanit", sans-serif' },
  { name: 'Noto Sans (Clean)', value: '"Noto Sans Thai", sans-serif' },
  { name: 'Prompt (Loopless)', value: '"Prompt", sans-serif' },
  { name: 'Andika (Readable)', value: '"Andika", sans-serif' },
];