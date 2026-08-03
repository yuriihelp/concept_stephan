import type { Goal, Habit } from '@/types';
import { sprintProgress } from '@/utils/sprints';
import { colorClasses } from '@/utils/colors';

interface SprintPathProps {
  goal: Goal;
  habits: Habit[];
}

export const SprintPath = ({ goal, habits }: SprintPathProps) => {
  const c = colorClasses(goal.color);

  return (
    <div className="space-y-0">
      {goal.sprints.map((sprint, index) => {
        const progress = sprintProgress(sprint, habits);
        const isLast = index === goal.sprints.length - 1;
        const align = index % 2 === 0 ? 'justify-start' : 'justify-end';

        return (
          <div key={sprint.id} className={`flex ${align}`}>
            <div className="flex flex-col items-center">
              <div
                className={`relative flex h-16 w-16 items-center justify-center rounded-full border-4 text-2xl ${
                  sprint.status === 'completed'
                    ? `${c.bg} border-transparent`
                    : sprint.status === 'active'
                    ? `bg-night-800 ${c.ring} animate-pulse`
                    : 'bg-night-800 border-night-700 opacity-50'
                }`}
              >
                {sprint.status === 'completed' && <span>✓</span>}
                {sprint.status === 'active' && <span>{goal.icon}</span>}
                {sprint.status === 'locked' && <span className="text-night-400">🔒</span>}
              </div>
              <div className="mt-1 max-w-[9rem] text-center">
                <p className="text-xs font-semibold text-night-100">{sprint.title}</p>
                {sprint.status === 'active' && (
                  <p className="text-[10px] text-night-400">
                    {progress.value}/{progress.target}
                  </p>
                )}
              </div>
              {!isLast && <div className="h-8 w-1 rounded-full bg-night-700" />}
            </div>
          </div>
        );
      })}
    </div>
  );
};
