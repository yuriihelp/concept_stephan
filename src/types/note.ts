import type { HabitColor } from './habit';

export interface Note {
  id: string;
  title: string;
  text: string;
  color: HabitColor;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}
