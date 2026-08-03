import type { AppState, Goal, Habit, LogStatus, Note, Reminder } from '@/types';
import { createDefaultProfile } from '@/types';
import { ACHIEVEMENTS } from '@/data/achievements';
import { XP_REWARDS, computeLevel } from '@/utils/xp';
import { sprintProgress } from '@/utils/sprints';
import { createId } from '@/utils/id';
import type { ParsedIcsEvent } from '@/utils/ics';

export const createInitialState = (): AppState => ({
  profile: createDefaultProfile(),
  habits: [],
  goals: [],
  notes: [],
  reminders: [],
  celebration: null,
});

export type AppAction =
  | { type: 'HYDRATE'; payload: AppState }
  | { type: 'COMPLETE_ONBOARDING'; payload: { name: string; items: { goal: Goal; habit: Habit }[] } }
  | { type: 'ADD_GOAL'; payload: { goal: Goal; habit: Habit } }
  | { type: 'DELETE_GOAL'; payload: { goalId: string } }
  | { type: 'ADD_STANDALONE_HABIT'; payload: Habit }
  | { type: 'LOG_HABIT'; payload: { habitId: string; dateKey: string; status: LogStatus; note?: string } }
  | { type: 'UPDATE_HABIT'; payload: Habit }
  | { type: 'ARCHIVE_HABIT'; payload: { habitId: string } }
  | { type: 'DELETE_HABIT'; payload: { habitId: string } }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: { noteId: string } }
  | { type: 'TOGGLE_PIN_NOTE'; payload: { noteId: string } }
  | { type: 'ADD_REMINDER'; payload: Reminder }
  | { type: 'UPDATE_REMINDER'; payload: Reminder }
  | { type: 'DELETE_REMINDER'; payload: { reminderId: string } }
  | { type: 'TOGGLE_REMINDER_DONE'; payload: { reminderId: string } }
  | { type: 'IMPORT_REMINDERS'; payload: ParsedIcsEvent[] }
  | { type: 'SET_NOTIFICATIONS_ENABLED'; payload: boolean }
  | { type: 'DISMISS_CELEBRATION' };

const withXp = (state: AppState, delta: number): { profile: AppState['profile']; leveledUp: boolean } => {
  const before = computeLevel(state.profile.xp).level;
  const xp = Math.max(0, state.profile.xp + delta);
  const after = computeLevel(xp).level;
  return { profile: { ...state.profile, xp }, leveledUp: after > before };
};

const advanceGoalSprints = (goal: Goal, habitsInGoal: Habit[]): { goal: Goal; xpGained: number; completedTitle?: string } => {
  const active = goal.sprints.find((s) => s.status === 'active');
  if (!active) return { goal, xpGained: 0 };

  const progress = sprintProgress(active, habitsInGoal);
  if (progress.ratio < 1) return { goal, xpGained: 0 };

  const sprints = goal.sprints.map((s) => {
    if (s.id === active.id) return { ...s, status: 'completed' as const, completedAt: new Date().toISOString() };
    if (s.order === active.order + 1) return { ...s, status: 'active' as const, startedAt: new Date().toISOString() };
    return s;
  });

  return { goal: { ...goal, sprints }, xpGained: XP_REWARDS.sprintComplete, completedTitle: active.title };
};

const checkAchievements = (state: AppState): { unlockedIds: string[]; xpGained: number; label?: string; icon?: string } => {
  const ctx = { habits: state.habits, goals: state.goals, notes: state.notes, reminders: state.reminders, profile: state.profile };
  const newlyUnlocked = ACHIEVEMENTS.filter(
    (a) => !state.profile.unlockedAchievementIds.includes(a.id) && a.check(ctx)
  );
  if (newlyUnlocked.length === 0) return { unlockedIds: [], xpGained: 0 };
  const last = newlyUnlocked[newlyUnlocked.length - 1];
  return {
    unlockedIds: newlyUnlocked.map((a) => a.id),
    xpGained: newlyUnlocked.length * XP_REWARDS.achievement,
    label: last.title,
    icon: last.icon,
  };
};

export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;

    case 'COMPLETE_ONBOARDING': {
      const goals = action.payload.items.map((i) => i.goal);
      const habits = action.payload.items.map((i) => i.habit);
      return {
        ...state,
        profile: { ...state.profile, name: action.payload.name, onboarded: true },
        goals: [...state.goals, ...goals],
        habits: [...state.habits, ...habits],
      };
    }

    case 'ADD_GOAL':
      return { ...state, goals: [...state.goals, action.payload.goal], habits: [...state.habits, action.payload.habit] };

    case 'ADD_STANDALONE_HABIT':
      return { ...state, habits: [...state.habits, action.payload] };

    case 'DELETE_GOAL':
      return {
        ...state,
        goals: state.goals.filter((g) => g.id !== action.payload.goalId),
        habits: state.habits.filter((h) => h.goalId !== action.payload.goalId),
      };

    case 'LOG_HABIT': {
      const { habitId, dateKey, status, note } = action.payload;
      const habit = state.habits.find((h) => h.id === habitId);
      if (!habit) return state;

      if (status === 'freeze' && state.profile.streakFreezeCount <= 0) return state;

      const updatedHabit: Habit = {
        ...habit,
        log: { ...habit.log, [dateKey]: { status, note, loggedAt: new Date().toISOString() } },
      };
      let habits = state.habits.map((h) => (h.id === habitId ? updatedHabit : h));

      let xpDelta = status === 'done' ? XP_REWARDS.checkIn : status === 'freeze' ? XP_REWARDS.freezeUse : 0;
      let profile = {
        ...state.profile,
        streakFreezeCount: status === 'freeze' ? state.profile.streakFreezeCount - 1 : state.profile.streakFreezeCount,
      };

      let goals = state.goals;
      let celebration: AppState['celebration'] = null;

      if (updatedHabit.goalId) {
        const goal = goals.find((g) => g.id === updatedHabit.goalId);
        if (goal) {
          const goalHabits = habits.filter((h) => h.goalId === goal.id);
          const result = advanceGoalSprints(goal, goalHabits);
          if (result.xpGained > 0) {
            goals = goals.map((g) => (g.id === goal.id ? result.goal : g));
            xpDelta += result.xpGained;
            celebration = { kind: 'sprint', label: result.completedTitle ?? '', icon: goal.icon };
          }
        }
      }

      const xpResult = withXp({ ...state, profile }, xpDelta);
      profile = xpResult.profile;

      const nextState: AppState = { ...state, habits, goals, profile, celebration };
      const achievementResult = checkAchievements(nextState);
      if (achievementResult.unlockedIds.length > 0) {
        profile = {
          ...profile,
          xp: profile.xp + achievementResult.xpGained,
          unlockedAchievementIds: [...profile.unlockedAchievementIds, ...achievementResult.unlockedIds],
        };
      }

      if (xpResult.leveledUp) {
        celebration = { kind: 'level', label: `Уровень ${computeLevel(profile.xp).level}`, icon: '⭐' };
      } else if (!celebration && achievementResult.unlockedIds.length > 0) {
        celebration = { kind: 'achievement', label: achievementResult.label ?? '', icon: achievementResult.icon ?? '🏅' };
      }

      return { ...state, habits, goals, profile, celebration };
    }

    case 'UPDATE_HABIT':
      return { ...state, habits: state.habits.map((h) => (h.id === action.payload.id ? action.payload : h)) };

    case 'ARCHIVE_HABIT':
      return {
        ...state,
        habits: state.habits.map((h) => (h.id === action.payload.habitId ? { ...h, archived: true } : h)),
      };

    case 'DELETE_HABIT':
      return { ...state, habits: state.habits.filter((h) => h.id !== action.payload.habitId) };

    case 'ADD_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] };

    case 'UPDATE_NOTE':
      return { ...state, notes: state.notes.map((n) => (n.id === action.payload.id ? action.payload : n)) };

    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.payload.noteId) };

    case 'TOGGLE_PIN_NOTE':
      return {
        ...state,
        notes: state.notes.map((n) => (n.id === action.payload.noteId ? { ...n, pinned: !n.pinned } : n)),
      };

    case 'ADD_REMINDER':
      return { ...state, reminders: [action.payload, ...state.reminders] };

    case 'UPDATE_REMINDER':
      return { ...state, reminders: state.reminders.map((r) => (r.id === action.payload.id ? action.payload : r)) };

    case 'DELETE_REMINDER':
      return { ...state, reminders: state.reminders.filter((r) => r.id !== action.payload.reminderId) };

    case 'TOGGLE_REMINDER_DONE':
      return {
        ...state,
        reminders: state.reminders.map((r) =>
          r.id === action.payload.reminderId ? { ...r, done: !r.done } : r
        ),
      };

    case 'IMPORT_REMINDERS': {
      const imported: Reminder[] = action.payload.map((e) => ({
        id: createId(),
        icsUid: createId(),
        title: e.title,
        notes: e.notes,
        dueAt: e.dueAt,
        repeat: 'none',
        done: false,
        createdAt: new Date().toISOString(),
      }));
      return { ...state, reminders: [...imported, ...state.reminders] };
    }

    case 'SET_NOTIFICATIONS_ENABLED':
      return { ...state, profile: { ...state.profile, notificationsEnabled: action.payload } };

    case 'DISMISS_CELEBRATION':
      return { ...state, celebration: null };

    default:
      return state;
  }
};
