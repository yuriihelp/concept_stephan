import { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { HabitCard } from '@/components/habits/HabitCard';
import { HabitFormModal } from '@/components/habits/HabitFormModal';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const HabitsPage = () => {
  const { state } = useAppState();
  const [formOpen, setFormOpen] = useState(false);
  const [showArchived, setShowArchived] = useState(false);

  const habits = state.habits.filter((h) => h.archived === showArchived);

  return (
    <div>
      <PageHeader
        title="Привычки"
        subtitle="Отмечай честно — без штрафов за паузу"
        action={
          <Button variant="secondary" onClick={() => setFormOpen(true)}>
            + Своя
          </Button>
        }
      />

      <div className="mb-3 flex gap-2 text-xs">
        <button
          onClick={() => setShowArchived(false)}
          className={`rounded-full px-3 py-1.5 font-semibold ${!showArchived ? 'bg-gold-500 text-night-900' : 'bg-night-800 text-night-300'}`}
        >
          Активные
        </button>
        <button
          onClick={() => setShowArchived(true)}
          className={`rounded-full px-3 py-1.5 font-semibold ${showArchived ? 'bg-gold-500 text-night-900' : 'bg-night-800 text-night-300'}`}
        >
          Архив
        </button>
      </div>

      <div className="space-y-3">
        {habits.length === 0 && (
          <Card className="text-center text-sm text-night-300">
            {showArchived ? 'Архив пуст' : 'Пока пусто — добавь привычку кнопкой выше или создай цель на вкладке «Цели»'}
          </Card>
        )}
        {habits.map((h) => (
          <HabitCard key={h.id} habit={h} />
        ))}
      </div>

      <HabitFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
};

export default HabitsPage;
