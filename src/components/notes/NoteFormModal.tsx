import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/context/AppStateContext';
import { createId } from '@/utils/id';
import { colorClasses } from '@/utils/colors';
import type { HabitColor, Note } from '@/types';

interface NoteFormModalProps {
  open: boolean;
  onClose: () => void;
  note: Note | null;
}

const COLORS: HabitColor[] = ['gold', 'sprout', 'sky', 'ember', 'violet', 'coral'];

export const NoteFormModal = ({ open, onClose, note }: NoteFormModalProps) => {
  const { dispatch } = useAppState();
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [color, setColor] = useState<HabitColor>('gold');

  useEffect(() => {
    if (open) {
      setTitle(note?.title ?? '');
      setText(note?.text ?? '');
      setColor(note?.color ?? 'gold');
    }
  }, [open, note]);

  const submit = () => {
    if (!text.trim()) return;
    const now = new Date().toISOString();
    if (note) {
      dispatch({ type: 'UPDATE_NOTE', payload: { ...note, title: title.trim(), text: text.trim(), color, updatedAt: now } });
    } else {
      const newNote: Note = { id: createId(), title: title.trim(), text: text.trim(), color, pinned: false, createdAt: now, updatedAt: now };
      dispatch({ type: 'ADD_NOTE', payload: newNote });
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={note ? 'Редактировать заметку' : 'Новая заметка'}>
      <div className="space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Заголовок (необязательно)"
          className="w-full rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
        />
        <textarea
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="О чём хочешь себе напомнить?"
          rows={5}
          className="w-full resize-none rounded-2xl bg-night-700 px-4 py-3 text-night-50 outline-none ring-gold-400 focus:ring-2"
        />
        <div className="flex gap-2">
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
        <Button className="w-full" onClick={submit} disabled={!text.trim()}>
          Сохранить
        </Button>
      </div>
    </Modal>
  );
};
