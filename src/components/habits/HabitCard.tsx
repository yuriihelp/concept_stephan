import { useState } from 'react';
import type { Habit } from '@/types';
import { useAppState } from '@/context/AppStateContext';
import { computeStreak, formatCounterLabel, scheduleLabel } from '@/utils/habitStats';
import { todayKey } from '@/utils/date';
import { colorClasses } from '@/utils/colors';
import { IconBadge } from '@/components/ui/IconBadge';
import { StreakCalendar } from './StreakCalendar';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface HabitCardProps {
  habit: Habit;
}

export const HabitCard = ({ habit }: HabitCardProps) => {
  const { state, dispatch } = useAppState();
  const [detailOpen, setDetailOpen] = useState(false);
  const streak = computeStreak(habit);
  const c = colorClasses(habit.color);
  const key = todayKey();
  const todayEntry = habit.log[key];

  const log = (status: 'done' | 'skipped' | 'freeze') => {
    dispatch({ type: 'LOG_HABIT', payload: { habitId: habit.id, dateKey: key, status } });
  };

  return (
    <>
      <div className="rounded-3xl bg-night-800 p-4 shadow-card">
        <button className="flex w-full items-center gap-3 text-left" onClick={() => setDetailOpen(true)}>
          <IconBadge icon={habit.icon} color={habit.color} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-bold text-night-50">{habit.title}</p>
            <p className="text-xs text-night-300">{scheduleLabel(habit)} · {formatCounterLabel(habit)}</p>
          </div>
          <div className="text-right">
            <p className={`font-display text-lg font-bold ${c.text}`}>{streak.current}</p>
            <p className="text-[10px] text-night-400">дней стрик</p>
          </div>
        </button>

        <div className="mt-3 flex gap-2">
          {todayEntry ? (
            <div className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-night-700 py-2.5 text-sm text-night-200">
              {todayEntry.status === 'done' && '✅ Сделано сегодня'}
              {todayEntry.status === 'freeze' && '🛡️ Заморожено — без вины'}
              {todayEntry.status === 'skipped' && '💤 Пропущено, это ок'}
            </div>
          ) : (
            <>
              <Button variant="primary" className="flex-1" onClick={() => log('done')}>
                ✓ Готово
              </Button>
              <Button variant="ghost" onClick={() => log('skipped')} title="Пропустить без вины">
                💤
              </Button>
              <Button
                variant="secondary"
                onClick={() => log('freeze')}
                disabled={state.profile.streakFreezeCount <= 0}
                title={`Заморозки: ${state.profile.streakFreezeCount}`}
              >
                🛡️ {state.profile.streakFreezeCount}
              </Button>
            </>
          )}
        </div>
      </div>

      <Modal open={detailOpen} onClose={() => setDetailOpen(false)} title={`${habit.icon} ${habit.title}`}>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-night-700 px-4 py-3">
            <div>
              <p className="text-xs text-night-300">Текущий стрик</p>
              <p className="font-display text-xl font-bold text-gold-400">{streak.current} дн.</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-night-300">Лучший стрик</p>
              <p className="font-display text-xl font-bold text-night-50">{streak.best} дн.</p>
            </div>
          </div>
          <p className="text-sm text-night-200">{formatCounterLabel(habit)}</p>
          <div>
            <p className="mb-2 text-xs text-night-300">Последние недели</p>
            <StreakCalendar habit={habit} />
          </div>
          <Button
            variant="danger"
            className="w-full"
            onClick={() => {
              dispatch({ type: 'ARCHIVE_HABIT', payload: { habitId: habit.id } });
              setDetailOpen(false);
            }}
          >
            Архивировать привычку
          </Button>
        </div>
      </Modal>
    </>
  );
};
