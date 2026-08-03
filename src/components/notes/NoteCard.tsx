import type { Note } from '@/types';
import { useAppState } from '@/context/AppStateContext';
import { colorClasses } from '@/utils/colors';
import { formatRuDate } from '@/utils/date';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
}

export const NoteCard = ({ note, onEdit }: NoteCardProps) => {
  const { dispatch } = useAppState();
  const c = colorClasses(note.color);

  return (
    <div className={`rounded-3xl border-l-4 bg-night-800 p-4 shadow-card ${c.border}`}>
      <div className="flex items-start justify-between gap-2">
        <button className="min-w-0 flex-1 text-left" onClick={() => onEdit(note)}>
          {note.title && <p className="truncate font-display font-bold text-night-50">{note.title}</p>}
          <p className="mt-1 line-clamp-4 whitespace-pre-wrap text-sm text-night-200">{note.text}</p>
          <p className="mt-2 text-[11px] text-night-400">{formatRuDate(new Date(note.updatedAt))}</p>
        </button>
        <div className="flex flex-col items-center gap-2">
          <button onClick={() => dispatch({ type: 'TOGGLE_PIN_NOTE', payload: { noteId: note.id } })} className="text-lg">
            {note.pinned ? '📌' : '📍'}
          </button>
          <button onClick={() => dispatch({ type: 'DELETE_NOTE', payload: { noteId: note.id } })} className="text-night-400">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};
