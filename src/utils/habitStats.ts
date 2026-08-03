import type { Habit } from '@/types';
import { addDays, isScheduledOn, parseKey, toKey, todayKey } from './date';

export interface StreakInfo {
  current: number;
  best: number;
}

/**
 * Streak counts consecutive scheduled days marked 'done' or 'freeze' (a freeze token
 * protects the streak without shaming a missed day — the whole point of the no-guilt design).
 * Today doesn't break the streak until the day is logged as skipped; it just isn't counted yet.
 */
export const computeStreak = (habit: Pick<Habit, 'log' | 'schedule' | 'createdAt'>): StreakInfo => {
  const created = parseKey(toKey(new Date(habit.createdAt)));
  const today = parseKey(todayKey());

  let current = 0;
  let cursor = today;
  const todayEntry = habit.log[toKey(today)];
  if (isScheduledOn(habit.schedule, today) && !todayEntry) {
    cursor = addDays(today, -1);
  }

  while (cursor.getTime() >= created.getTime()) {
    if (!isScheduledOn(habit.schedule, cursor)) {
      cursor = addDays(cursor, -1);
      continue;
    }
    const entry = habit.log[toKey(cursor)];
    if (entry && (entry.status === 'done' || entry.status === 'freeze')) {
      current += 1;
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }

  let best = current;
  let running = 0;
  let scan = created;
  while (scan.getTime() <= today.getTime()) {
    if (!isScheduledOn(habit.schedule, scan)) {
      scan = addDays(scan, 1);
      continue;
    }
    const entry = habit.log[toKey(scan)];
    if (entry && (entry.status === 'done' || entry.status === 'freeze')) {
      running += 1;
      best = Math.max(best, running);
    } else if (toKey(scan) !== todayKey()) {
      running = 0;
    }
    scan = addDays(scan, 1);
  }

  return { current, best };
};

export const countByStatus = (habit: Habit, status: 'done' | 'skipped' | 'freeze'): number =>
  Object.values(habit.log).filter((entry) => entry.status === status).length;

export const totalCompletions = (habit: Habit): number => countByStatus(habit, 'done');

/** Money/time saved (for "quit" habits) or count built (for "build" habits), in the counter's unit. */
export const computeCounterValue = (habit: Habit): number => {
  if (habit.counter.type === 'none') return 0;
  const cleanDays = countByStatus(habit, 'done') + countByStatus(habit, 'freeze');
  if (habit.kind === 'quit') {
    return Math.round((habit.counter.baselinePerDay ?? 0) * cleanDays * 100) / 100;
  }
  return totalCompletions(habit);
};

export const completionsSince = (habit: Habit, sinceIso?: string): number => {
  if (!sinceIso) return totalCompletions(habit);
  const sinceKey = toKey(new Date(sinceIso));
  return Object.entries(habit.log).filter(([key, entry]) => key >= sinceKey && entry.status === 'done').length;
};

export const formatCounterLabel = (habit: Habit): string => {
  const value = computeCounterValue(habit);
  if (habit.counter.type === 'money') return `Сэкономлено ${value.toLocaleString('ru-RU')} ${habit.counter.unitLabel ?? '₽'}`;
  if (habit.counter.type === 'time') return `Сэкономлено ${value} ${habit.counter.unitLabel ?? 'ч'}`;
  if (habit.counter.type === 'count') return `${value} ${habit.counter.unitLabel ?? 'раз'}`;
  return '';
};

export const scheduleLabel = (habit: Pick<Habit, 'schedule'>): string => {
  if (habit.schedule === 'daily') return 'Каждый день';
  if (habit.schedule === 'weekdays') return 'По будням';
  const names = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  return habit.schedule.map((d) => names[d]).join(', ');
};
