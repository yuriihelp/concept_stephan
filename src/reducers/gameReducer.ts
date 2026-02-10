import { GameState, DailyTask } from '../types';
import { xpToLevel, DAILY_TASKS_TEMPLATE } from '../constants/gameBalance';

export type GameAction =
  | { type: 'ADD_COINS'; amount: number }
  | { type: 'ADD_XP'; amount: number }
  | { type: 'UNLOCK_ACHIEVEMENT'; id: string }
  | { type: 'SET_PLAYER'; name: string; grade: number }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'UPDATE_DAILY_TASK'; taskId: string; progress: number }
  | { type: 'RESET_DAILY_TASKS' }
  | { type: 'LOAD_STATE'; state: GameState };

export const initialGameState: GameState = {
  playerName: '',
  grade: 1,
  coins: 0,
  totalXP: 0,
  level: 1,
  achievements: [],
  onboardingComplete: false,
  dailyStreak: 0,
  lastPlayedDate: '',
  dailyTasks: DAILY_TASKS_TEMPLATE.map(t => ({
    ...t,
    current: 0,
    completed: false,
  })),
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'ADD_COINS':
      return { ...state, coins: Math.max(0, state.coins + action.amount) };

    case 'ADD_XP': {
      const totalXP = state.totalXP + action.amount;
      return { ...state, totalXP, level: xpToLevel(totalXP) };
    }

    case 'UNLOCK_ACHIEVEMENT':
      if (state.achievements.includes(action.id)) return state;
      return { ...state, achievements: [...state.achievements, action.id] };

    case 'SET_PLAYER':
      return { ...state, playerName: action.name, grade: action.grade };

    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        onboardingComplete: true,
        coins: 50,
        lastPlayedDate: new Date().toISOString().split('T')[0],
      };

    case 'UPDATE_DAILY_TASK':
      return {
        ...state,
        dailyTasks: state.dailyTasks.map(t =>
          t.id === action.taskId
            ? {
                ...t,
                current: Math.min(t.current + action.progress, t.target),
                completed: t.current + action.progress >= t.target,
              }
            : t
        ),
      };

    case 'RESET_DAILY_TASKS':
      return {
        ...state,
        dailyTasks: DAILY_TASKS_TEMPLATE.map(t => ({
          ...t,
          current: 0,
          completed: false,
        })),
        dailyStreak: state.dailyStreak + 1,
        lastPlayedDate: new Date().toISOString().split('T')[0],
      };

    case 'LOAD_STATE':
      return action.state;

    default:
      return state;
  }
}
