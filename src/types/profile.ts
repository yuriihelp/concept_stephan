export interface Profile {
  name: string;
  createdAt: string;
  onboarded: boolean;
  xp: number;
  streakFreezeCount: number;
  notificationsEnabled: boolean;
  lastMotivationDate?: string;
  unlockedAchievementIds: string[];
}

export const createDefaultProfile = (): Profile => ({
  name: '',
  createdAt: new Date().toISOString(),
  onboarded: false,
  xp: 0,
  streakFreezeCount: 2,
  notificationsEnabled: false,
  unlockedAchievementIds: [],
});
