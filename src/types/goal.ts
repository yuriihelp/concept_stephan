import type { HabitColor } from './habit';

export type SprintStatus = 'locked' | 'active' | 'completed';

export type SprintTargetType = 'streak' | 'total_completions' | 'manual';

export interface Sprint {
  id: string;
  goalId: string;
  order: number;
  title: string;
  description: string;
  durationDays: number;
  targetType: SprintTargetType;
  targetValue: number;
  status: SprintStatus;
  startedAt?: string;
  completedAt?: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: HabitColor;
  habitIds: string[];
  createdAt: string;
  targetDate?: string;
  sprints: Sprint[];
  completedAt?: string;
  archived: boolean;
}
