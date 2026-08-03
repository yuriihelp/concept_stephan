import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/context/AppStateContext';
import { GOAL_TEMPLATES } from '@/data/goalTemplates';
import { instantiateCustomGoal, instantiateGoalFromTemplate } from '@/utils/goalFactory';

interface GoalFormModalProps {
  open: boolean;
  onClose: () => void;
}

export const GoalFormModal = ({ open, onClose }: GoalFormModalProps) => {
  const { state, dispatch } = useAppState();
  const [mode, setMode] = useState<'templates' | 'custom'>('templates');
  const [customTitle, setCustomTitle] = useState('');
  const [customHabit, setCustomHabit] = useState('');

  const usedTemplateIds = new Set(
    state.goals.map((g) => GOAL_TEMPLATES.find((t) => t.title === g.title)?.id).filter(Boolean)
  );

  const addTemplate = (id: (typeof GOAL_TEMPLATES)[number]['id']) => {
    const template = GOAL_TEMPLATES.find((t) => t.id === id);
    if (!template) return;
    const { goal, habit } = instantiateGoalFromTemplate(template);
    dispatch({ type: 'ADD_GOAL', payload: { goal, habit } });
    onClose();
  };

  const addCustom = () => {
    if (!customTitle.trim() || !customHabit.trim()) return;
    const { goal, habit } = instantiateCustomGoal({
      title: customTitle.trim(),
      icon: '🎯',
      color: 'violet',
      habitTitle: customHabit.trim(),
      habitIcon: '🎯',
      kind: 'build',
      schedule: 'daily',
    });
    dispatch({ type: 'ADD_GOAL', payload: { goal, habit } });
    setCustomTitle('');
    setCustomHabit('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Новая цель">
      <div className="mb-4 flex gap-2 text-xs">
        <button
          onClick={() => setMode('templates')}
          className={`rounded-full px-3 py-1.5 font-semibold ${mode === 'templates' ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-300'}`}
        >
          Готовые
        </button>
        <button
          onClick={() => setMode('custom')}
          className={`rounded-full px-3 py-1.5 font-semibold ${mode === 'custom' ? 'bg-gold-500 text-night-900' : 'bg-night-700 text-night-300'}`}
        >
          Своя
        </button>
      </div>

      {mode === 'templates' ? (
        <div className="space-y-3">
          {GOAL_TEMPLATES.map((t) => (
            <button
              key={t.id}
              disabled={usedTemplateIds.has(t.id)}
              onClick={() => addTemplate(t.id)}
              className="flex w-full items-center gap-3 rounded-2xl bg-night-700 p-4 text-left disabled:opacity-40"
            >
              <span className="text-2xl">{t.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold text-night-50">{t.title}</p>
                <p className="text-xs text-night-300">{usedTemplateIds.has(t.id) ? 'Уже добавлено' : t.description}</p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <input
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="Название цели (например: Учить испанский)"
            className="w-full rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
          />
          <input
            value={customHabit}
            onChange={(e) => setCustomHabit(e.target.value)}
            placeholder="Ежедневное действие (например: 15 минут практики)"
            className="w-full rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
          />
          <Button className="w-full" onClick={addCustom} disabled={!customTitle.trim() || !customHabit.trim()}>
            Создать цель
          </Button>
        </div>
      )}
    </Modal>
  );
};
