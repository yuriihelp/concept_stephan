import { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { AtlantMascot } from '@/components/atlant/AtlantMascot';
import { Button } from '@/components/ui/Button';
import { GOAL_TEMPLATES } from '@/data/goalTemplates';
import { instantiateGoalFromTemplate } from '@/utils/goalFactory';

type Step = 'welcome' | 'name' | 'goals' | 'baseline' | 'done';

export const OnboardingPage = () => {
  const { dispatch } = useAppState();
  const [step, setStep] = useState<Step>('welcome');
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [smokingCost, setSmokingCost] = useState(250);
  const [seriesHours, setSeriesHours] = useState(2);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const needsBaseline = selected.has('quit_smoking') || selected.has('no_series');

  const finish = () => {
    const items = GOAL_TEMPLATES.filter((t) => selected.has(t.id)).map((t) => {
      const overrides = t.id === 'quit_smoking' ? { baselinePerDay: smokingCost } : t.id === 'no_series' ? { baselinePerDay: seriesHours } : undefined;
      return instantiateGoalFromTemplate(t, overrides);
    });
    dispatch({ type: 'COMPLETE_ONBOARDING', payload: { name: name.trim() || 'Атлант', items } });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-10 text-center safe-top safe-bottom">
      {step === 'welcome' && (
        <div className="animate-scale-in flex flex-col items-center gap-6">
          <AtlantMascot level={1} size={200} />
          <div>
            <h1 className="font-display text-3xl font-bold text-gold-400">Атлант</h1>
            <p className="mt-2 max-w-xs text-night-300">
              Игровой планировщик привычек. Без давления, без вины — маленькими спринтами к большой цели.
            </p>
          </div>
          <Button onClick={() => setStep('name')} className="w-full max-w-xs">
            Начать путь
          </Button>
        </div>
      )}

      {step === 'name' && (
        <div className="animate-slide-up flex w-full max-w-xs flex-col gap-6">
          <div className="text-5xl">👋</div>
          <div>
            <h2 className="font-display text-xl font-bold text-night-50">Как тебя называть?</h2>
            <p className="mt-1 text-sm text-night-300">Так Атлант будет обращаться к тебе в советах</p>
          </div>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Твоё имя"
            className="rounded-2xl bg-night-800 px-4 py-3 text-center text-night-50 outline-none ring-gold-400 focus:ring-2"
          />
          <Button onClick={() => setStep('goals')}>Далее</Button>
        </div>
      )}

      {step === 'goals' && (
        <div className="animate-slide-up flex w-full max-w-sm flex-col gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-night-50">Что будем менять?</h2>
            <p className="mt-1 text-sm text-night-300">Выбери одну или несколько целей — можно добавить остальные позже</p>
          </div>
          <div className="flex flex-col gap-3">
            {GOAL_TEMPLATES.map((t) => (
              <button
                key={t.id}
                onClick={() => toggle(t.id)}
                className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-colors ${
                  selected.has(t.id) ? 'border-gold-400 bg-gold-500/10' : 'border-night-700 bg-night-800'
                }`}
              >
                <span className="text-3xl">{t.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold text-night-50">{t.title}</p>
                  <p className="text-xs text-night-300">{t.description}</p>
                </div>
                {selected.has(t.id) && <span className="text-gold-400">✓</span>}
              </button>
            ))}
          </div>
          <Button disabled={selected.size === 0} onClick={() => setStep(needsBaseline ? 'baseline' : 'done')}>
            Далее
          </Button>
        </div>
      )}

      {step === 'baseline' && (
        <div className="animate-slide-up flex w-full max-w-xs flex-col gap-6">
          <h2 className="font-display text-xl font-bold text-night-50">Пара цифр для счётчика</h2>
          {selected.has('quit_smoking') && (
            <label className="flex flex-col gap-1 text-left text-sm text-night-200">
              Сколько в среднем тратишь в день на сигареты, ₽?
              <input
                type="number"
                value={smokingCost}
                onChange={(e) => setSmokingCost(Number(e.target.value))}
                className="rounded-xl bg-night-800 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
              />
            </label>
          )}
          {selected.has('no_series') && (
            <label className="flex flex-col gap-1 text-left text-sm text-night-200">
              Сколько часов в день уходит на сериалы?
              <input
                type="number"
                value={seriesHours}
                onChange={(e) => setSeriesHours(Number(e.target.value))}
                className="rounded-xl bg-night-800 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
              />
            </label>
          )}
          <Button onClick={() => setStep('done')}>Далее</Button>
        </div>
      )}

      {step === 'done' && (
        <div className="animate-pop flex flex-col items-center gap-6">
          <AtlantMascot level={1} size={180} />
          <div>
            <h2 className="font-display text-2xl font-bold text-gold-400">Готово, {name || 'Атлант'}!</h2>
            <p className="mt-2 max-w-xs text-night-300">
              Первый спринт уже активен. Никакой спешки — только следующий чистый день.
            </p>
          </div>
          <Button onClick={finish} className="w-full max-w-xs">
            Вперёд
          </Button>
        </div>
      )}
    </div>
  );
};

export default OnboardingPage;
