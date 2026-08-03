import { useEffect } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { showLocalNotification } from '@/utils/notifications';
import { MOTIVATION_COMEBACK, MOTIVATION_STREAK } from '@/data/tips';
import { computeStreak } from '@/utils/habitStats';
import { todayKey } from '@/utils/date';

const LAST_NOTIFIED_KEY = 'atlant_last_notified';
const NOTIFY_HOUR = 19;
const CHECK_INTERVAL_MS = 5 * 60 * 1000;

/**
 * Best-effort daily nudge, Duolingo-style: fires once per day after 19:00 while the app/tab
 * is open. A true background push (also while the app is closed) needs a push server, which
 * this client-only PWA doesn't have.
 */
export const useDailyMotivation = (): void => {
  const { state } = useAppState();
  const { notificationsEnabled } = state.profile;
  const habits = state.habits;

  useEffect(() => {
    if (!notificationsEnabled) return;

    const check = () => {
      const now = new Date();
      if (now.getHours() < NOTIFY_HOUR) return;
      if (localStorage.getItem(LAST_NOTIFIED_KEY) === todayKey()) return;

      const hasActiveStreak = habits.some((h) => computeStreak(h).current > 0);
      const pool = hasActiveStreak ? MOTIVATION_STREAK : MOTIVATION_COMEBACK;
      const message = pool[Math.floor(Math.random() * pool.length)];
      showLocalNotification('Атлант', message);
      localStorage.setItem(LAST_NOTIFIED_KEY, todayKey());
    };

    check();
    const id = setInterval(check, CHECK_INTERVAL_MS);
    return () => clearInterval(id);
  }, [notificationsEnabled, habits]);
};
