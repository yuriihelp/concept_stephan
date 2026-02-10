export type MiniGameType = 'word-scramble' | 'speed-reader' | 'memory-cards' | 'sentence-builder';

export interface MiniGame {
  id: string;
  name: string;
  description: string;
  type: MiniGameType;
  emoji: string;
  difficulty: 1 | 2 | 3;
  rewardCoins: number;
  rewardXP: number;
}

export interface GameResult {
  gameId: string;
  score: number;
  maxScore: number;
  coinsEarned: number;
  xpEarned: number;
  timestamp: string;
}
