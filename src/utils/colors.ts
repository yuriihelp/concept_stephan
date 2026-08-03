import type { HabitColor } from '@/types';

export interface ColorClasses {
  bg: string;
  bgSoft: string;
  text: string;
  ring: string;
  border: string;
  fill: string;
}

const MAP: Record<HabitColor, ColorClasses> = {
  gold: { bg: 'bg-gold-500', bgSoft: 'bg-gold-500/15', text: 'text-gold-400', ring: 'ring-gold-400', border: 'border-gold-400', fill: '#f2a83c' },
  sprout: { bg: 'bg-sprout-500', bgSoft: 'bg-sprout-500/15', text: 'text-sprout-400', ring: 'ring-sprout-400', border: 'border-sprout-400', fill: '#22c55e' },
  sky: { bg: 'bg-sky-500', bgSoft: 'bg-sky-500/15', text: 'text-sky-400', ring: 'ring-sky-400', border: 'border-sky-400', fill: '#0ea5e9' },
  ember: { bg: 'bg-ember-500', bgSoft: 'bg-ember-500/15', text: 'text-ember-400', ring: 'ring-ember-400', border: 'border-ember-400', fill: '#f43f5e' },
  violet: { bg: 'bg-violet-500', bgSoft: 'bg-violet-500/15', text: 'text-violet-400', ring: 'ring-violet-400', border: 'border-violet-400', fill: '#8b5cf6' },
  coral: { bg: 'bg-orange-500', bgSoft: 'bg-orange-500/15', text: 'text-orange-400', ring: 'ring-orange-400', border: 'border-orange-400', fill: '#f97316' },
};

export const colorClasses = (color: HabitColor): ColorClasses => MAP[color];
