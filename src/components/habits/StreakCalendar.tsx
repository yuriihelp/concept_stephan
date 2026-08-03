import type { Habit } from '@/types';
import { addDays, isScheduledOn, toKey, todayKey } from '@/utils/date';

interface StreakCalendarProps {
  habit: Habit;
  days?: number;
}

const STATUS_CLASSES: Record<string, string> = {
  done: 'bg-sprout-500',
  freeze: 'bg-sky-400',
  skipped: 'bg-ember-500/50',
  unscheduled: 'bg-transparent',
  empty: 'bg-night-700',
};

export const StreakCalendar = ({ habit, days = 42 }: StreakCalendarProps) => {
  const today = new Date();
  const cells = Array.from({ length: days }, (_, i) => addDays(today, i - (days - 1)));

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1">
      {cells.map((date) => {
        const key = toKey(date);
        const entry = habit.log[key];
        const scheduled = isScheduledOn(habit.schedule, date);
        const isToday = key === todayKey();
        const status = !scheduled ? 'unscheduled' : entry ? entry.status : 'empty';
        return (
          <div
            key={key}
            title={key}
            className={`h-5 w-5 shrink-0 rounded-md ${STATUS_CLASSES[status]} ${isToday ? 'ring-2 ring-gold-400' : ''}`}
          />
        );
      })}
    </div>
  );
};
