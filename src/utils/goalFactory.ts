import type { Goal, Habit, Sprint } from '@/types';
import { GENERIC_SPRINT_STEPS, type GoalTemplate } from '@/data/goalTemplates';
import { createId } from './id';

const buildSprints = (goalId: string, steps: { title: string; description: string; durationDays: number; targetType: Sprint['targetType']; targetValue: number }[]): Sprint[] =>
  steps.map((step, index) => ({
    id: createId(),
    goalId,
    order: index,
    title: step.title,
    description: step.description,
    durationDays: step.durationDays,
    targetType: step.targetType,
    targetValue: step.targetValue,
    status: index === 0 ? 'active' : 'locked',
    startedAt: index === 0 ? new Date().toISOString() : undefined,
  }));

export const instantiateGoalFromTemplate = (
  template: GoalTemplate,
  overrides?: { baselinePerDay?: number }
): { goal: Goal; habit: Habit } => {
  const goalId = createId();
  const habitId = createId();
  const now = new Date().toISOString();

  const habit: Habit = {
    id: habitId,
    title: template.habit.title,
    icon: template.habit.icon,
    color: template.color,
    kind: template.habit.kind,
    category: template.habit.category,
    createdAt: now,
    goalId,
    schedule: template.habit.schedule,
    counter: {
      ...template.habit.counter,
      baselinePerDay: overrides?.baselinePerDay ?? template.habit.counter.baselinePerDay,
    },
    log: {},
    archived: false,
  };

  const goal: Goal = {
    id: goalId,
    title: template.title,
    description: template.description,
    icon: template.icon,
    color: template.color,
    habitIds: [habitId],
    createdAt: now,
    sprints: buildSprints(
      goalId,
      template.sprints.map((s) => ({ ...s }))
    ),
    archived: false,
  };

  return { goal, habit };
};

export const instantiateCustomGoal = (input: {
  title: string;
  icon: string;
  color: Habit['color'];
  habitTitle: string;
  habitIcon: string;
  kind: Habit['kind'];
  schedule: Habit['schedule'];
}): { goal: Goal; habit: Habit } => {
  const goalId = createId();
  const habitId = createId();
  const now = new Date().toISOString();

  const habit: Habit = {
    id: habitId,
    title: input.habitTitle,
    icon: input.habitIcon,
    color: input.color,
    kind: input.kind,
    category: 'custom',
    createdAt: now,
    goalId,
    schedule: input.schedule,
    counter: { type: 'count', unitLabel: 'раз' },
    log: {},
    archived: false,
  };

  const goal: Goal = {
    id: goalId,
    title: input.title,
    description: 'Своя цель, свой темп.',
    icon: input.icon,
    color: input.color,
    habitIds: [habitId],
    createdAt: now,
    sprints: buildSprints(
      goalId,
      GENERIC_SPRINT_STEPS.map((step) => ({
        title: step.title,
        description: `${step.days} ${step.description}`,
        durationDays: step.days,
        targetType: 'streak' as const,
        targetValue: step.days,
      }))
    ),
    archived: false,
  };

  return { goal, habit };
};
