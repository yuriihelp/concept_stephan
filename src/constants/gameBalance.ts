export const XP_PER_LEVEL = 100;
export const MAX_LEVEL = 50;
export const MAX_SKILL = 100;

export const QUIZ_REWARDS = {
  1: { coins: 30, xp: 20 },
  2: { coins: 50, xp: 40 },
  3: { coins: 80, xp: 60 },
};

export const MINI_GAME_REWARDS = {
  1: { coins: 15, xp: 10 },
  2: { coins: 25, xp: 20 },
  3: { coins: 40, xp: 30 },
};

export const TAMAGOTCHI_DECAY = {
  hunger: 0.5,
  happiness: 0.3,
  energy: 0.2,
  cleanliness: 0.15,
};

export const TAMAGOTCHI_MAX_DECAY_ON_RETURN = 50;
export const SKILL_BOOST_PER_QUIZ = 5;
export const SKILL_BOOST_PER_GAME = 3;

export const DAILY_TASKS_TEMPLATE = [
  { id: 'read-pages', description: 'Прочитать 10 страниц', target: 10, rewardCoins: 20 },
  { id: 'complete-quiz', description: 'Пройти викторину', target: 1, rewardCoins: 50 },
  { id: 'play-game', description: 'Сыграть в мини-игру', target: 1, rewardCoins: 15 },
  { id: 'feed-avatar', description: 'Покормить питомца', target: 1, rewardCoins: 10 },
];

export function xpToLevel(totalXP: number): number {
  return Math.min(Math.floor(totalXP / XP_PER_LEVEL) + 1, MAX_LEVEL);
}

export function xpProgress(totalXP: number): { current: number; needed: number } {
  return { current: totalXP % XP_PER_LEVEL, needed: XP_PER_LEVEL };
}
