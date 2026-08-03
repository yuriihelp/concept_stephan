import type { Reminder } from '@/types';
import { useAppState } from '@/context/AppStateContext';
import { formatRuDateTime } from '@/utils/date';
import { buildIcs, downloadIcs, icsFileName } from '@/utils/ics';

const REPEAT_LABEL: Record<Reminder['repeat'], string> = {
  none: 'Один раз',
  daily: 'Каждый день',
  weekly: 'Каждую неделю',
  weekdays: 'По будням',
};

interface ReminderCardProps {
  reminder: Reminder;
  onEdit: (reminder: Reminder) => void;
}

export const ReminderCard = ({ reminder, onEdit }: ReminderCardProps) => {
  const { dispatch } = useAppState();

  const addToCalendar = () => {
    const ics = buildIcs([reminder]);
    downloadIcs(ics, icsFileName('reminder'));
  };

  return (
    <div className={`rounded-3xl bg-night-800 p-4 shadow-card ${reminder.done ? 'opacity-50' : ''}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_REMINDER_DONE', payload: { reminderId: reminder.id } })}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
            reminder.done ? 'border-sprout-500 bg-sprout-500 text-night-900' : 'border-night-500'
          }`}
        >
          {reminder.done && '✓'}
        </button>
        <button className="min-w-0 flex-1 text-left" onClick={() => onEdit(reminder)}>
          <p className={`font-display font-bold text-night-50 ${reminder.done ? 'line-through' : ''}`}>{reminder.title}</p>
          {reminder.notes && <p className="mt-0.5 text-sm text-night-300">{reminder.notes}</p>}
          <p className="mt-1 text-xs text-night-400">
            {formatRuDateTime(reminder.dueAt)} · {REPEAT_LABEL[reminder.repeat]}
          </p>
        </button>
        <button onClick={() => dispatch({ type: 'DELETE_REMINDER', payload: { reminderId: reminder.id } })} className="text-night-400">
          ✕
        </button>
      </div>
      <button
        onClick={addToCalendar}
        className="mt-3 w-full rounded-xl bg-night-700 py-2 text-xs font-semibold text-night-100 active:scale-95"
      >
        📅 Добавить в Календарь iPhone
      </button>
    </div>
  );
};
