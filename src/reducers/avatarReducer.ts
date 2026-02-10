import { AvatarState } from '../types';
import { clamp } from '../utils/calculations';

export type AvatarAction =
  | { type: 'CREATE_AVATAR'; payload: AvatarState }
  | { type: 'EQUIP_ITEM'; slot: string; itemId: string }
  | { type: 'UNEQUIP_ITEM'; slot: string }
  | { type: 'ADD_TO_INVENTORY'; itemId: string }
  | { type: 'FEED'; amount: number }
  | { type: 'PLAY'; amount: number }
  | { type: 'WASH'; amount: number }
  | { type: 'REST'; amount: number }
  | { type: 'DECAY_STATS'; elapsed: number }
  | { type: 'LEVEL_SKILL'; skill: string; amount: number }
  | { type: 'LOAD_STATE'; state: AvatarState };

export const initialAvatarState: AvatarState = {
  id: '',
  name: '',
  type: 'cat',
  appearance: {
    bodyColor: '#f59e0b',
    eyeColor: '#3b82f6',
  },
  equipped: {
    head: null,
    body: null,
    legs: null,
    accessory: null,
    pet: null,
  },
  skills: {
    reading: 5,
    vocabulary: 5,
    comprehension: 5,
    speed: 5,
    creativity: 5,
  },
  tamagotchi: {
    hunger: 80,
    happiness: 80,
    energy: 80,
    cleanliness: 80,
  },
  inventory: [],
};

export function avatarReducer(state: AvatarState, action: AvatarAction): AvatarState {
  switch (action.type) {
    case 'CREATE_AVATAR':
      return { ...action.payload };

    case 'EQUIP_ITEM':
      return {
        ...state,
        equipped: { ...state.equipped, [action.slot]: action.itemId },
      };

    case 'UNEQUIP_ITEM':
      return {
        ...state,
        equipped: { ...state.equipped, [action.slot]: null },
      };

    case 'ADD_TO_INVENTORY':
      if (state.inventory.includes(action.itemId)) return state;
      return { ...state, inventory: [...state.inventory, action.itemId] };

    case 'FEED':
      return {
        ...state,
        tamagotchi: {
          ...state.tamagotchi,
          hunger: clamp(state.tamagotchi.hunger + action.amount, 0, 100),
          happiness: clamp(state.tamagotchi.happiness + 5, 0, 100),
        },
      };

    case 'PLAY':
      return {
        ...state,
        tamagotchi: {
          ...state.tamagotchi,
          happiness: clamp(state.tamagotchi.happiness + action.amount, 0, 100),
          energy: clamp(state.tamagotchi.energy - 10, 0, 100),
        },
      };

    case 'WASH':
      return {
        ...state,
        tamagotchi: {
          ...state.tamagotchi,
          cleanliness: clamp(state.tamagotchi.cleanliness + action.amount, 0, 100),
          happiness: clamp(state.tamagotchi.happiness + 3, 0, 100),
        },
      };

    case 'REST':
      return {
        ...state,
        tamagotchi: {
          ...state.tamagotchi,
          energy: clamp(state.tamagotchi.energy + action.amount, 0, 100),
          hunger: clamp(state.tamagotchi.hunger - 5, 0, 100),
        },
      };

    case 'DECAY_STATS': {
      const factor = Math.min(action.elapsed, 50);
      return {
        ...state,
        tamagotchi: {
          hunger: clamp(state.tamagotchi.hunger - factor * 0.5, 0, 100),
          happiness: clamp(state.tamagotchi.happiness - factor * 0.3, 0, 100),
          energy: clamp(state.tamagotchi.energy - factor * 0.2, 0, 100),
          cleanliness: clamp(state.tamagotchi.cleanliness - factor * 0.15, 0, 100),
        },
      };
    }

    case 'LEVEL_SKILL': {
      const skill = action.skill as keyof typeof state.skills;
      if (!(skill in state.skills)) return state;
      return {
        ...state,
        skills: {
          ...state.skills,
          [skill]: clamp(state.skills[skill] + action.amount, 0, 100),
        },
      };
    }

    case 'LOAD_STATE':
      return action.state;

    default:
      return state;
  }
}
