export interface Achievement {
  id: string;
  name: string;
  description: string;
  emoji: string;
  condition: string;
  unlocked: boolean;
}

export interface DailyTask {
  id: string;
  description: string;
  target: number;
  current: number;
  rewardCoins: number;
  completed: boolean;
}

export interface GameState {
  playerName: string;
  grade: number;
  coins: number;
  totalXP: number;
  level: number;
  achievements: string[];
  onboardingComplete: boolean;
  dailyStreak: number;
  lastPlayedDate: string;
  dailyTasks: DailyTask[];
}
