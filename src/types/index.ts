export * from './habit';
export * from './goal';
export * from './note';
export * from './reminder';
export * from './profile';

import type { Habit } from './habit';
import type { Goal } from './goal';
import type { Note } from './note';
import type { Reminder } from './reminder';
import type { Profile } from './profile';

export interface AppState {
  profile: Profile;
  habits: Habit[];
  goals: Goal[];
  notes: Note[];
  reminders: Reminder[];
  /** id of the achievement most recently unlocked, shown as a celebration toast then cleared */
  celebration?: { kind: 'achievement' | 'sprint' | 'level'; label: string; icon: string } | null;
}
