export const XP_REWARDS = {
  checkIn: 10,
  freezeUse: 5,
  sprintComplete: 150,
  achievement: 50,
} as const;

export interface LevelInfo {
  level: number;
  xpIntoLevel: number;
  xpForNext: number;
  progress: number;
}

/** Cumulative xp required to finish a given level (triangular growth → gentle, ever-slower pacing). */
const cumulativeXp = (level: number): number => 50 * level * (level + 1);

export const computeLevel = (xp: number): LevelInfo => {
  let level = 1;
  while (cumulativeXp(level) <= xp) level += 1;
  const prevCum = cumulativeXp(level - 1);
  const nextCum = cumulativeXp(level);
  return {
    level,
    xpIntoLevel: xp - prevCum,
    xpForNext: nextCum - prevCum,
    progress: (xp - prevCum) / (nextCum - prevCum),
  };
};

const TITLES: [number, string][] = [
  [1, 'Держит равновесие'],
  [3, 'Крепнущие плечи'],
  [5, 'Твёрдая опора'],
  [8, 'Держит небо'],
  [12, 'Несокрушимый'],
  [18, 'Атлант'],
];

export const titleForLevel = (level: number): string => {
  let result = TITLES[0][1];
  for (const [threshold, title] of TITLES) {
    if (level >= threshold) result = title;
  }
  return result;
};
