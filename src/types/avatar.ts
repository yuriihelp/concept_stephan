export type AvatarType = 'human-boy' | 'human-girl' | 'cat' | 'dragon' | 'fox' | 'robot';

export interface AvatarAppearance {
  bodyColor: string;
  eyeColor: string;
  hairStyle?: string;
  hairColor?: string;
}

export interface TamagotchiStats {
  hunger: number;
  happiness: number;
  energy: number;
  cleanliness: number;
}

export interface AvatarSkills {
  reading: number;
  vocabulary: number;
  comprehension: number;
  speed: number;
  creativity: number;
}

export interface EquippedItems {
  head: string | null;
  body: string | null;
  legs: string | null;
  accessory: string | null;
  pet: string | null;
}

export interface AvatarState {
  id: string;
  name: string;
  type: AvatarType;
  appearance: AvatarAppearance;
  equipped: EquippedItems;
  skills: AvatarSkills;
  tamagotchi: TamagotchiStats;
  inventory: string[];
}
