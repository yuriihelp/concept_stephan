import type { Goal, Habit, Note, Profile, Reminder } from '@/types';
import { computeStreak } from '@/utils/habitStats';

export interface AchievementContext {
  habits: Habit[];
  goals: Goal[];
  notes: Note[];
  reminders: Reminder[];
  profile: Profile;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (ctx: AchievementContext) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_checkin',
    title: 'Первый шаг',
    description: 'Отметь первую выполненную привычку',
    icon: '🥇',
    check: (ctx) => ctx.habits.some((h) => Object.values(h.log).some((e) => e.status === 'done')),
  },
  {
    id: 'streak_3',
    title: 'Разгон',
    description: 'Держи стрик 3 дня подряд',
    icon: '🔥',
    check: (ctx) => ctx.habits.some((h) => computeStreak(h).current >= 3),
  },
  {
    id: 'streak_7',
    title: 'Неделя силы',
    description: 'Держи стрик 7 дней подряд',
    icon: '⚡',
    check: (ctx) => ctx.habits.some((h) => computeStreak(h).current >= 7),
  },
  {
    id: 'streak_30',
    title: 'Железная воля',
    description: 'Держи стрик 30 дней подряд',
    icon: '🏔️',
    check: (ctx) => ctx.habits.some((h) => computeStreak(h).current >= 30),
  },
  {
    id: 'sprint_1',
    title: 'Первый спринт',
    description: 'Заверши свой первый мини-спринт',
    icon: '🚩',
    check: (ctx) => ctx.goals.some((g) => g.sprints.some((s) => s.status === 'completed')),
  },
  {
    id: 'goal_complete',
    title: 'Цель покорена',
    description: 'Заверши все спринты одной цели',
    icon: '🏆',
    check: (ctx) => ctx.goals.some((g) => g.sprints.length > 0 && g.sprints.every((s) => s.status === 'completed')),
  },
  {
    id: 'three_habits',
    title: 'Тройной обет',
    description: 'Веди 3 привычки одновременно',
    icon: '🗿',
    check: (ctx) => ctx.habits.filter((h) => !h.archived).length >= 3,
  },
  {
    id: 'freeze_used',
    title: 'Мудрость Атланта',
    description: 'Используй заморозку стрика в трудный день',
    icon: '🛡️',
    check: (ctx) => ctx.habits.some((h) => Object.values(h.log).some((e) => e.status === 'freeze')),
  },
  {
    id: 'note_taker',
    title: 'Летописец',
    description: 'Создай 5 заметок',
    icon: '📝',
    check: (ctx) => ctx.notes.length >= 5,
  },
  {
    id: 'planner',
    title: 'Стратег',
    description: 'Создай 5 напоминаний',
    icon: '🗓️',
    check: (ctx) => ctx.reminders.length >= 5,
  },
];
