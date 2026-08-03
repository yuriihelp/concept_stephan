import { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { GoalCard } from '@/components/goals/GoalCard';
import { GoalFormModal } from '@/components/goals/GoalFormModal';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const GoalsPage = () => {
  const { state } = useAppState();
  const [formOpen, setFormOpen] = useState(false);
  const goals = state.goals.filter((g) => !g.archived);

  return (
    <div>
      <PageHeader
        title="Цели"
        subtitle="Большая цель — маленькие спринты"
        action={
          <Button variant="secondary" onClick={() => setFormOpen(true)}>
            + Цель
          </Button>
        }
      />

      <div className="space-y-3">
        {goals.length === 0 && <Card className="text-center text-sm text-night-300">Пока нет целей — добавь первую</Card>}
        {goals.map((g) => (
          <GoalCard key={g.id} goal={g} habits={state.habits.filter((h) => h.goalId === g.id)} />
        ))}
      </div>

      <GoalFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </div>
  );
};

export default GoalsPage;
