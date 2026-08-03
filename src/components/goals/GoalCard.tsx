import { useState } from 'react';
import type { Goal, Habit } from '@/types';
import { activeSprint, goalOverallProgress, sprintProgress } from '@/utils/sprints';
import { colorClasses } from '@/utils/colors';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { IconBadge } from '@/components/ui/IconBadge';
import { Modal } from '@/components/ui/Modal';
import { SprintPath } from './SprintPath';

interface GoalCardProps {
  goal: Goal;
  habits: Habit[];
}

export const GoalCard = ({ goal, habits }: GoalCardProps) => {
  const [open, setOpen] = useState(false);
  const c = colorClasses(goal.color);
  const overall = goalOverallProgress(goal);
  const active = activeSprint(goal);
  const activeProgress = active ? sprintProgress(active, habits) : null;
  const completed = overall === 1;

  return (
    <>
      <button className="w-full rounded-3xl bg-night-800 p-4 text-left shadow-card" onClick={() => setOpen(true)}>
        <div className="flex items-center gap-3">
          <IconBadge icon={goal.icon} color={goal.color} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="font-display font-bold text-night-50">{goal.title}</p>
            <p className="truncate text-xs text-night-300">
              {completed ? 'Цель покорена! 🏆' : active ? `Спринт: ${active.title}` : goal.description}
            </p>
          </div>
        </div>
        <div className="mt-3">
          <ProgressBar ratio={overall} colorClass={c.bg} />
          <div className="mt-1 flex justify-between text-[11px] text-night-400">
            <span>{goal.sprints.filter((s) => s.status === 'completed').length}/{goal.sprints.length} спринтов</span>
            {activeProgress && !completed && (
              <span>
                {activeProgress.value}/{activeProgress.target}
              </span>
            )}
          </div>
        </div>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={`${goal.icon} ${goal.title}`}>
        <p className="mb-4 text-sm text-night-300">{goal.description}</p>
        <SprintPath goal={goal} habits={habits} />
      </Modal>
    </>
  );
};
