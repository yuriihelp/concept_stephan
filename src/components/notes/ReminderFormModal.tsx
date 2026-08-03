import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/context/AppStateContext';
import { createId } from '@/utils/id';
import type { Reminder, RepeatRule } from '@/types';

interface ReminderFormModalProps {
  open: boolean;
  onClose: () => void;
  reminder: Reminder | null;
}

const pad = (n: number) => String(n).padStart(2, '0');

const toLocalInputValue = (iso: string): string => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const defaultDue = (): string => {
  const d = new Date();
  d.setHours(d.getHours() + 1, 0, 0, 0);
  return toLocalInputValue(d.toISOString());
};

const fromLocalInputValue = (value: string): string => new Date(value).toISOString();

const REPEAT_OPTIONS: { value: RepeatRule; label: string }[] = [
  { value: 'none', label: 'Один раз' },
  { value: 'daily', label: 'Каждый день' },
  { value: 'weekdays', label: 'По будням' },
  { value: 'weekly', label: 'Каждую неделю' },
];

export const ReminderFormModal = ({ open, onClose, reminder }: ReminderFormModalProps) => {
  const { dispatch } = useAppState();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [dueAt, setDueAt] = useState(defaultDue());
  const [repeat, setRepeat] = useState<RepeatRule>('none');

  useEffect(() => {
    if (open) {
      setTitle(reminder?.title ?? '');
      setNotes(reminder?.notes ?? '');
      setDueAt(reminder ? toLocalInputValue(reminder.dueAt) : defaultDue());
      setRepeat(reminder?.repeat ?? 'none');
    }
  }, [open, reminder]);

  const submit = () => {
    if (!title.trim() || !dueAt) return;
    if (reminder) {
      dispatch({
        type: 'UPDATE_REMINDER',
        payload: { ...reminder, title: title.trim(), notes: notes.trim(), dueAt: fromLocalInputValue(dueAt), repeat },
      });
    } else {
      const newReminder: Reminder = {
        id: createId(),
        icsUid: createId(),
        title: title.trim(),
        notes: notes.trim(),
        dueAt: fromLocalInputValue(dueAt),
        repeat,
        done: false,
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_REMINDER', payload: newReminder });
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={reminder ? 'Редактировать напоминание' : 'Новое напоминание'}>
      <div className="space-y-3">
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Что напомнить?"
          className="w-full rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
        />
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Детали (необязательно)"
          rows={3}
          className="w-full resize-none rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
        />
        <input
          type="datetime-local"
          value={dueAt}
          onChange={(e) => setDueAt(e.target.value)}
          className="w-full rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
        />
        <div className="grid grid-cols-2 gap-2">
          {REPEAT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRepeat(opt.value)}
              className={`rounded-xl py-2 text-sm font-semibold ${
                repeat === opt.value ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <Button className="w-full" onClick={submit} disabled={!title.trim()}>
          Сохранить
        </Button>
      </div>
    </Modal>
  );
};
