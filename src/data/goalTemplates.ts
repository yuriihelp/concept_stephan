import type { CounterConfig, HabitCategory, HabitColor, HabitKind, HabitSchedule, SprintTargetType } from '@/types';

export interface GoalTemplateSprint {
  title: string;
  description: string;
  durationDays: number;
  targetType: SprintTargetType;
  targetValue: number;
}

export interface GoalTemplate {
  id: 'quit_smoking' | 'no_series' | 'sport' | 'custom';
  title: string;
  description: string;
  icon: string;
  color: HabitColor;
  habit: {
    title: string;
    icon: string;
    kind: HabitKind;
    category: HabitCategory;
    schedule: HabitSchedule;
    counter: CounterConfig;
  };
  sprints: GoalTemplateSprint[];
}

export const GOAL_TEMPLATES: GoalTemplate[] = [
  {
    id: 'quit_smoking',
    title: 'Бросить курить',
    description: 'Каждый чистый день — кирпичик в основании. Атлант дышит свободнее.',
    icon: '🚭',
    color: 'sprout',
    habit: {
      title: 'День без сигарет',
      icon: '🚭',
      kind: 'quit',
      category: 'smoking',
      schedule: 'daily',
      counter: { type: 'money', unitLabel: '₽', baselinePerDay: 250, currency: '₽' },
    },
    sprints: [
      { title: 'Первый шаг', description: '3 дня подряд без сигарет', durationDays: 3, targetType: 'streak', targetValue: 3 },
      { title: 'Неделя свободы', description: '7 дней подряд — организм говорит спасибо', durationDays: 7, targetType: 'streak', targetValue: 7 },
      { title: 'Ломаем привычку', description: '14 дней — тяга слабеет', durationDays: 14, targetType: 'streak', targetValue: 14 },
      { title: 'Новый рефлекс', description: '21 день — рождается новая привычка', durationDays: 21, targetType: 'streak', targetValue: 21 },
      { title: 'Месяц без сигарет', description: '30 дней подряд', durationDays: 30, targetType: 'streak', targetValue: 30 },
      { title: 'Лёгкие дышат', description: '60 дней — кровь и лёгкие восстанавливаются', durationDays: 60, targetType: 'streak', targetValue: 60 },
      { title: 'Атлант свободен', description: '90 дней подряд без сигарет', durationDays: 90, targetType: 'streak', targetValue: 90 },
    ],
  },
  {
    id: 'no_series',
    title: 'Меньше сериалов',
    description: 'Возвращаем себе вечера. Время — тоже сила Атланта.',
    icon: '📺',
    color: 'sky',
    habit: {
      title: 'Вечер без сериалов',
      icon: '📴',
      kind: 'quit',
      category: 'series',
      schedule: 'daily',
      counter: { type: 'time', unitLabel: 'ч', baselinePerDay: 2 },
    },
    sprints: [
      { title: 'Первый вечер', description: '3 вечера подряд без залипания', durationDays: 3, targetType: 'streak', targetValue: 3 },
      { title: 'Свободная неделя', description: '7 дней подряд', durationDays: 7, targetType: 'streak', targetValue: 7 },
      { title: 'Новые вечерние ритуалы', description: '14 дней — вечер занят другим', durationDays: 14, targetType: 'streak', targetValue: 14 },
      { title: 'Месяц перезагрузки', description: '30 дней подряд', durationDays: 30, targetType: 'streak', targetValue: 30 },
      { title: 'Контроль на подкорке', description: '60 дней подряд', durationDays: 60, targetType: 'streak', targetValue: 60 },
    ],
  },
  {
    id: 'sport',
    title: 'Заниматься спортом',
    description: 'Каждая тренировка — ещё один мускул под сводом неба.',
    icon: '🏋️',
    color: 'gold',
    habit: {
      title: 'Тренировка',
      icon: '🏋️',
      kind: 'build',
      category: 'sport',
      schedule: [1, 3, 5],
      counter: { type: 'count', unitLabel: 'тренировок' },
    },
    sprints: [
      { title: 'Первая тренировка', description: 'Сделать первый подход', durationDays: 7, targetType: 'total_completions', targetValue: 1 },
      { title: 'Втянулся', description: '5 тренировок позади', durationDays: 14, targetType: 'total_completions', targetValue: 5 },
      { title: 'Ритм недели', description: '10 тренировок', durationDays: 21, targetType: 'total_completions', targetValue: 10 },
      { title: 'Месяц движения', description: '20 тренировок', durationDays: 35, targetType: 'total_completions', targetValue: 20 },
      { title: 'Сила Атланта', description: '40 тренировок', durationDays: 60, targetType: 'total_completions', targetValue: 40 },
    ],
  },
];

export const GENERIC_SPRINT_STEPS: { title: string; description: string; days: number }[] = [
  { title: 'Первый шаг', description: 'дней подряд', days: 3 },
  { title: 'Первая неделя', description: 'дней подряд', days: 7 },
  { title: 'Закрепляем', description: 'дней подряд', days: 14 },
  { title: 'Новая привычка', description: 'дней подряд', days: 21 },
  { title: 'Месяц позади', description: 'дней подряд', days: 30 },
  { title: 'Уверенный путь', description: 'дней подряд', days: 60 },
];
