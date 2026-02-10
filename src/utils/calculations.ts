import { MAX_SKILL } from '../constants/gameBalance';

export function calculateQuizReward(correctAnswers: number, totalQuestions: number, difficulty: 1 | 2 | 3) {
  const ratio = correctAnswers / totalQuestions;
  const baseCoins = [30, 50, 80][difficulty - 1];
  const baseXP = [20, 40, 60][difficulty - 1];
  return {
    coins: Math.round(baseCoins * ratio),
    xp: Math.round(baseXP * ratio),
  };
}

export function calculateSkillBoost(currentValue: number, amount: number): number {
  return Math.min(currentValue + amount, MAX_SKILL);
}

export function getAvatarExpression(tamagotchi: { hunger: number; happiness: number; energy: number }): string {
  if (tamagotchi.hunger < 20) return 'hungry';
  if (tamagotchi.happiness < 20) return 'sad';
  if (tamagotchi.energy < 20) return 'sleepy';
  return 'happy';
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
