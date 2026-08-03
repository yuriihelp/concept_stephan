import { useEffect } from 'react';
import { useAppState } from '@/context/AppStateContext';

const KIND_LABEL: Record<string, string> = {
  sprint: 'Спринт завершён!',
  achievement: 'Новое достижение!',
  level: 'Новый уровень!',
};

export const Celebration = () => {
  const { state, dispatch } = useAppState();
  const celebration = state.celebration;

  useEffect(() => {
    if (!celebration) return;
    const t = setTimeout(() => dispatch({ type: 'DISMISS_CELEBRATION' }), 3200);
    return () => clearTimeout(t);
  }, [celebration, dispatch]);

  if (!celebration) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-night-950/60 px-6"
      onClick={() => dispatch({ type: 'DISMISS_CELEBRATION' })}
    >
      <div className="animate-pop flex flex-col items-center gap-3 rounded-3xl bg-night-800 px-8 py-8 text-center shadow-glow">
        <div className="relative text-6xl">
          {celebration.icon}
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 animate-confetti text-lg"
              style={{ animationDelay: `${i * 90}ms`, transform: `rotate(${i * 60}deg) translateX(30px)` }}
            >
              ✨
            </span>
          ))}
        </div>
        <p className="font-display text-lg font-bold text-gold-400">{KIND_LABEL[celebration.kind]}</p>
        {celebration.label && <p className="text-night-100">{celebration.label}</p>}
      </div>
    </div>
  );
};
