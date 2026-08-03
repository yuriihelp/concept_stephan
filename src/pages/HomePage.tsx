import { useAppState } from '@/context/AppStateContext';
import { AtlantMascot } from '@/components/atlant/AtlantMascot';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Card } from '@/components/ui/Card';
import { HabitCard } from '@/components/habits/HabitCard';
import { computeLevel, titleForLevel } from '@/utils/xp';
import { computeCounterValue } from '@/utils/habitStats';
import { tipForCategory } from '@/data/tips';
import { activeSprint, sprintProgress } from '@/utils/sprints';
import { colorClasses } from '@/utils/colors';

export const HomePage = () => {
  const { state } = useAppState();
  const { profile, habits, goals } = state;
  const level = computeLevel(profile.xp);
  const activeHabits = habits.filter((h) => !h.archived);

  const tip = tipForCategory(activeHabits[0]?.category ?? 'general');

  const moneyHabit = activeHabits.find((h) => h.counter.type === 'money');
  const timeHabit = activeHabits.find((h) => h.counter.type === 'time');
  const countHabit = activeHabits.find((h) => h.counter.type === 'count');

  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <AtlantMascot level={level.level} size={150} />
        <div>
          <p className="font-display text-lg font-bold text-night-50">
            Привет, {profile.name}!
          </p>
          <p className="text-sm text-gold-400">{titleForLevel(level.level)} · Уровень {level.level}</p>
        </div>
        <div className="w-full max-w-xs">
          <ProgressBar ratio={level.progress} />
          <p className="mt-1 text-[11px] text-night-400">
            {level.xpIntoLevel} / {level.xpForNext} XP до следующего уровня
          </p>
        </div>
      </div>

      {(moneyHabit || timeHabit || countHabit) && (
        <div className="grid grid-cols-3 gap-2">
          {moneyHabit && (
            <Card className="text-center">
              <p className="text-2xl">💰</p>
              <p className="font-display text-sm font-bold text-night-50">{computeCounterValue(moneyHabit).toLocaleString('ru-RU')} ₽</p>
              <p className="text-[10px] text-night-400">сэкономлено</p>
            </Card>
          )}
          {timeHabit && (
            <Card className="text-center">
              <p className="text-2xl">⏳</p>
              <p className="font-display text-sm font-bold text-night-50">{computeCounterValue(timeHabit)} ч</p>
              <p className="text-[10px] text-night-400">свободного времени</p>
            </Card>
          )}
          {countHabit && (
            <Card className="text-center">
              <p className="text-2xl">🏋️</p>
              <p className="font-display text-sm font-bold text-night-50">{computeCounterValue(countHabit)}</p>
              <p className="text-[10px] text-night-400">тренировок</p>
            </Card>
          )}
        </div>
      )}

      <Card className="border border-gold-500/20 bg-gold-500/5">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-400">Совет дня</p>
        <p className="mt-1 text-sm text-night-100">{tip}</p>
      </Card>

      {goals.length > 0 && (
        <div>
          <h3 className="mb-2 font-display font-bold text-night-50">Активные спринты</h3>
          <div className="space-y-2">
            {goals
              .filter((g) => !g.archived)
              .map((g) => {
                const sprint = activeSprint(g);
                if (!sprint) return null;
                const goalHabits = habits.filter((h) => h.goalId === g.id);
                const progress = sprintProgress(sprint, goalHabits);
                const c = colorClasses(g.color);
                return (
                  <Card key={g.id}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-night-100">{g.icon} {sprint.title}</span>
                      <span className="text-night-400">{progress.value}/{progress.target}</span>
                    </div>
                    <div className="mt-2">
                      <ProgressBar ratio={progress.ratio} colorClass={c.bg} />
                    </div>
                  </Card>
                );
              })}
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-2 font-display font-bold text-night-50">Сегодня</h3>
        <div className="space-y-3">
          {activeHabits.length === 0 && (
            <Card className="text-center text-sm text-night-300">Пока нет привычек — добавь первую на вкладке «Цели»</Card>
          )}
          {activeHabits.map((h) => (
            <HabitCard key={h.id} habit={h} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
