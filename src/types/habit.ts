export type HabitColor = 'gold' | 'sprout' | 'sky' | 'ember' | 'violet' | 'coral';

export type HabitKind = 'build' | 'quit';

export type HabitCategory = 'smoking' | 'series' | 'sport' | 'custom';

export type HabitSchedule = 'daily' | 'weekdays' | number[];

export type LogStatus = 'done' | 'skipped' | 'freeze';

export interface HabitLogEntry {
  status: LogStatus;
  note?: string;
  loggedAt: string;
}

export type CounterType = 'money' | 'time' | 'count' | 'none';

export interface CounterConfig {
  type: CounterType;
  unitLabel?: string;
  /** Cost/duration avoided per day, used for "quit" habits to compute savings (money, hours). */
  baselinePerDay?: number;
  currency?: string;
}

export interface Habit {
  id: string;
  title: string;
  icon: string;
  color: HabitColor;
  kind: HabitKind;
  category: HabitCategory;
  createdAt: string;
  goalId?: string;
  schedule: HabitSchedule;
  counter: CounterConfig;
  /** date (YYYY-MM-DD) -> log entry */
  log: Record<string, HabitLogEntry>;
  archived: boolean;
}
