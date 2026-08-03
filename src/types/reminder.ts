export type RepeatRule = 'none' | 'daily' | 'weekly' | 'weekdays';

export interface Reminder {
  id: string;
  /** stable UID used for calendar (.ics) export so re-exporting updates the same event */
  icsUid: string;
  title: string;
  notes: string;
  dueAt: string;
  repeat: RepeatRule;
  habitId?: string;
  done: boolean;
  createdAt: string;
}
