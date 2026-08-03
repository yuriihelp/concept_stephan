import type { Goal, Habit, Sprint } from '@/types';
import { computeStreak, completionsSince } from './habitStats';

export const activeSprint = (goal: Goal): Sprint | undefined => goal.sprints.find((s) => s.status === 'active');

export const nextLockedSprint = (goal: Goal): Sprint | undefined => goal.sprints.find((s) => s.status === 'locked');

export interface SprintProgress {
  value: number;
  target: number;
  ratio: number;
}

export const sprintProgress = (sprint: Sprint, goalHabits: Habit[]): SprintProgress => {
  if (sprint.targetType === 'manual') {
    const done = sprint.status === 'completed';
    return { value: done ? 1 : 0, target: 1, ratio: done ? 1 : 0 };
  }

  if (sprint.targetType === 'streak') {
    const best = goalHabits.reduce((max, h) => Math.max(max, computeStreak(h).current), 0);
    const value = Math.min(best, sprint.targetValue);
    return { value, target: sprint.targetValue, ratio: sprint.targetValue > 0 ? value / sprint.targetValue : 0 };
  }

  const total = goalHabits.reduce((sum, h) => sum + completionsSince(h, sprint.startedAt), 0);
  const value = Math.min(total, sprint.targetValue);
  return { value, target: sprint.targetValue, ratio: sprint.targetValue > 0 ? value / sprint.targetValue : 0 };
};

export const goalOverallProgress = (goal: Goal): number => {
  if (goal.sprints.length === 0) return 0;
  const completed = goal.sprints.filter((s) => s.status === 'completed').length;
  return completed / goal.sprints.length;
};
