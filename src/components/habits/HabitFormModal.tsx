import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/context/AppStateContext';
import { createId } from '@/utils/id';
import { colorClasses } from '@/utils/colors';
import type { Habit, HabitColor } from '@/types';

interface HabitFormModalProps {
  open: boolean;
  onClose: () => void;
}

const ICONS = ['🎯', '📖', '💧', '🧘', '🥗', '🛌', '🚶', '✍️', '🧹', '💊'];
const COLORS: HabitColor[] = ['gold', 'sprout', 'sky', 'ember', 'violet', 'coral'];

export const HabitFormModal = ({ open, onClose }: HabitFormModalProps) => {
  const { dispatch } = useAppState();
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState(ICONS[0]);
  const [color, setColor] = useState<HabitColor>('gold');
  const [kind, setKind] = useState<Habit['kind']>('build');
  const [schedule, setSchedule] = useState<'daily' | 'weekdays'>('daily');

  const submit = () => {
    if (!title.trim()) return;
    const habit: Habit = {
      id: createId(),
      title: title.trim(),
      icon,
      color,
      kind,
      category: 'custom',
      createdAt: new Date().toISOString(),
      schedule,
      counter: { type: 'count', unitLabel: 'раз' },
      log: {},
      archived: false,
    };
    dispatch({ type: 'ADD_STANDALONE_HABIT', payload: habit });
    setTitle('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Новая привычка">
      <div className="space-y-4">
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Например: Пить воду"
          className="w-full rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
        />

        <div>
          <p className="mb-2 text-xs text-night-300">Иконка</p>
          <div className="flex flex-wrap gap-2">
            {ICONS.map((i) => (
              <button
                key={i}
                onClick={() => setIcon(i)}
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                  icon === i ? 'bg-gold-500/25 ring-2 ring-gold-400' : 'bg-night-700'
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs text-night-300">Цвет</p>
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`h-8 w-8 rounded-full border-2 p-0.5 ${color === c ? 'border-night-50' : 'border-transparent'}`}
              >
                <span className={`block h-full w-full rounded-full ${colorClasses(c).bg}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setKind('build')}
            className={`rounded-xl py-2 text-sm font-semibold ${kind === 'build' ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-200'}`}
          >
            Построить
          </button>
          <button
            onClick={() => setKind('quit')}
            className={`rounded-xl py-2 text-sm font-semibold ${kind === 'quit' ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-200'}`}
          >
            Отказаться
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setSchedule('daily')}
            className={`rounded-xl py-2 text-sm font-semibold ${schedule === 'daily' ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-200'}`}
          >
            Каждый день
          </button>
          <button
            onClick={() => setSchedule('weekdays')}
            className={`rounded-xl py-2 text-sm font-semibold ${schedule === 'weekdays' ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-200'}`}
          >
            По будням
          </button>
        </div>

        <Button className="w-full" onClick={submit} disabled={!title.trim()}>
          Создать
        </Button>
      </div>
    </Modal>
  );
};
