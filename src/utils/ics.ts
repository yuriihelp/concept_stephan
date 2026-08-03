import type { Reminder, RepeatRule } from '@/types';

const pad = (n: number): string => String(n).padStart(2, '0');

/** Floating local time (no Z / TZID) — iOS Calendar reads it in the device's own timezone. */
const toIcsLocalDateTime = (iso: string): string => {
  const d = new Date(iso);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(
    d.getMinutes()
  )}${pad(d.getSeconds())}`;
};

const toIcsStamp = (date: Date): string =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(
    date.getUTCHours()
  )}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;

const escapeIcsText = (text: string): string =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

const foldLine = (line: string): string => {
  // RFC 5545 lines should be folded at 75 octets; keep it simple/safe for typical short reminder text.
  if (line.length <= 74) return line;
  const chunks: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    chunks.push(rest.slice(0, 74));
    rest = ' ' + rest.slice(74);
  }
  chunks.push(rest);
  return chunks.join('\r\n');
};

const rruleFor = (repeat: RepeatRule): string | null => {
  switch (repeat) {
    case 'daily':
      return 'RRULE:FREQ=DAILY';
    case 'weekly':
      return 'RRULE:FREQ=WEEKLY';
    case 'weekdays':
      return 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR';
    default:
      return null;
  }
};

const reminderToVEvent = (reminder: Reminder): string => {
  const lines = [
    'BEGIN:VEVENT',
    `UID:${reminder.icsUid}@atlant.app`,
    `DTSTAMP:${toIcsStamp(new Date())}`,
    `DTSTART:${toIcsLocalDateTime(reminder.dueAt)}`,
    `SUMMARY:${escapeIcsText(reminder.title)}`,
  ];
  if (reminder.notes) lines.push(`DESCRIPTION:${escapeIcsText(reminder.notes)}`);
  const rrule = rruleFor(reminder.repeat);
  if (rrule) lines.push(rrule);
  lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escapeIcsText(reminder.title)}`, 'TRIGGER:-PT10M', 'END:VALARM');
  lines.push('END:VEVENT');
  return lines.map(foldLine).join('\r\n');
};

export const buildIcs = (reminders: Reminder[], calendarName = 'Атлант'): string => {
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Atlant//Habits Planner//RU',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`,
    ...reminders.map(reminderToVEvent),
    'END:VCALENDAR',
  ];
  return body.join('\r\n');
};

/** Keep exported filenames plain ASCII — non-Latin characters in the `download` attribute can silently drop the .ics extension in some browsers. */
export const icsFileName = (base: string): string => `atlant-${base}.ics`;

export const downloadIcs = (content: string, filename: string): void => {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

export interface ParsedIcsEvent {
  title: string;
  notes: string;
  dueAt: string;
}

/** Best-effort VEVENT parser for importing a calendar file into reminders — not a full RFC 5545 implementation. */
export const parseIcs = (text: string): ParsedIcsEvent[] => {
  const unfolded = text.replace(/\r?\n[ \t]/g, '');
  const events: ParsedIcsEvent[] = [];
  const blocks = unfolded.split('BEGIN:VEVENT').slice(1);

  for (const block of blocks) {
    const body = block.split('END:VEVENT')[0];
    const summaryMatch = body.match(/SUMMARY:(.+)/);
    const dtStartMatch = body.match(/DTSTART[^:]*:(\d{8}T\d{6})/);
    const descMatch = body.match(/DESCRIPTION:(.+)/);
    if (!summaryMatch || !dtStartMatch) continue;

    const raw = dtStartMatch[1];
    const year = Number(raw.slice(0, 4));
    const month = Number(raw.slice(4, 6)) - 1;
    const day = Number(raw.slice(6, 8));
    const hour = Number(raw.slice(9, 11));
    const minute = Number(raw.slice(11, 13));
    const date = new Date(year, month, day, hour, minute);

    events.push({
      title: summaryMatch[1].replace(/\\,/g, ',').replace(/\\;/g, ';').trim(),
      notes: descMatch ? descMatch[1].replace(/\\,/g, ',').replace(/\\;/g, ';').replace(/\\n/g, '\n').trim() : '',
      dueAt: date.toISOString(),
    });
  }

  return events;
};
