import { useRef, useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { NoteCard } from '@/components/notes/NoteCard';
import { NoteFormModal } from '@/components/notes/NoteFormModal';
import { ReminderCard } from '@/components/notes/ReminderCard';
import { ReminderFormModal } from '@/components/notes/ReminderFormModal';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { buildIcs, downloadIcs, icsFileName, parseIcs } from '@/utils/ics';
import type { Note, Reminder } from '@/types';

type Tab = 'notes' | 'reminders';

export const NotesPage = () => {
  const { state, dispatch } = useAppState();
  const [tab, setTab] = useState<Tab>('reminders');
  const [noteModal, setNoteModal] = useState<{ open: boolean; note: Note | null }>({ open: false, note: null });
  const [reminderModal, setReminderModal] = useState<{ open: boolean; reminder: Reminder | null }>({ open: false, reminder: null });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sortedNotes = [...state.notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  const sortedReminders = [...state.reminders].sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());

  const exportAll = () => {
    const ics = buildIcs(state.reminders.filter((r) => !r.done));
    downloadIcs(ics, icsFileName('reminders'));
  };

  const importFile = async (file: File) => {
    const text = await file.text();
    const events = parseIcs(text);
    if (events.length > 0) dispatch({ type: 'IMPORT_REMINDERS', payload: events });
  };

  return (
    <div>
      <PageHeader
        title="Заметки"
        subtitle="Мысли и напоминания в одном месте"
        action={
          <Button variant="secondary" onClick={() => (tab === 'notes' ? setNoteModal({ open: true, note: null }) : setReminderModal({ open: true, reminder: null }))}>
            + Добавить
          </Button>
        }
      />

      <div className="mb-3 flex gap-2 text-xs">
        <button
          onClick={() => setTab('reminders')}
          className={`rounded-full px-3 py-1.5 font-semibold ${tab === 'reminders' ? 'bg-gold-500 text-night-900' : 'bg-night-800 text-night-300'}`}
        >
          Напоминания
        </button>
        <button
          onClick={() => setTab('notes')}
          className={`rounded-full px-3 py-1.5 font-semibold ${tab === 'notes' ? 'bg-gold-500 text-night-900' : 'bg-night-800 text-night-300'}`}
        >
          Заметки
        </button>
      </div>

      {tab === 'reminders' && (
        <>
          <Card className="mb-3 flex items-center justify-between gap-2 text-xs">
            <span className="text-night-300">Синхронизация с Календарём iPhone через .ics</span>
          </Card>
          <div className="mb-3 flex gap-2">
            <Button variant="secondary" className="flex-1 text-xs" onClick={exportAll} disabled={state.reminders.length === 0}>
              📤 Экспорт всех
            </Button>
            <Button variant="secondary" className="flex-1 text-xs" onClick={() => fileInputRef.current?.click()}>
              📥 Импорт .ics
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".ics,text/calendar"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])}
            />
          </div>
          <div className="space-y-3">
            {sortedReminders.length === 0 && <Card className="text-center text-sm text-night-300">Пока нет напоминаний</Card>}
            {sortedReminders.map((r) => (
              <ReminderCard key={r.id} reminder={r} onEdit={(rem) => setReminderModal({ open: true, reminder: rem })} />
            ))}
          </div>
        </>
      )}

      {tab === 'notes' && (
        <div className="space-y-3">
          {sortedNotes.length === 0 && <Card className="text-center text-sm text-night-300">Пока нет заметок</Card>}
          {sortedNotes.map((n) => (
            <NoteCard key={n.id} note={n} onEdit={(note) => setNoteModal({ open: true, note })} />
          ))}
        </div>
      )}

      <NoteFormModal open={noteModal.open} onClose={() => setNoteModal({ open: false, note: null })} note={noteModal.note} />
      <ReminderFormModal open={reminderModal.open} onClose={() => setReminderModal({ open: false, reminder: null })} reminder={reminderModal.reminder} />
    </div>
  );
};

export default NotesPage;
