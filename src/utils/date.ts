import type { HabitSchedule } from '@/types';

export const toKey = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const todayKey = (): string => toKey(new Date());

export const parseKey = (key: string): Date => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const addDays = (date: Date, days: number): Date => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const isSameDay = (a: Date, b: Date): boolean => toKey(a) === toKey(b);

export const isScheduledOn = (schedule: HabitSchedule, date: Date): boolean => {
  if (schedule === 'daily') return true;
  const day = date.getDay();
  if (schedule === 'weekdays') return day >= 1 && day <= 5;
  return schedule.includes(day);
};

const RU_MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

export const formatRuDate = (date: Date): string => `${date.getDate()} ${RU_MONTHS[date.getMonth()]}`;

export const formatRuDateTime = (iso: string): string => {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${formatRuDate(d)}, ${hh}:${mm}`;
};

export const daysBetween = (a: Date, b: Date): number => {
  const ms = parseKey(toKey(b)).getTime() - parseKey(toKey(a)).getTime();
  return Math.round(ms / 86_400_000);
};
