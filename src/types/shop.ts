export type ItemCategory = 'armor' | 'accessory' | 'outfit' | 'food' | 'toy' | 'background';
export type ItemRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type EquipSlot = 'head' | 'body' | 'legs' | 'accessory' | 'pet';

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  category: ItemCategory;
  equipSlot?: EquipSlot;
  price: number;
  rarity: ItemRarity;
  emoji: string;
  statBoost?: {
    skill: string;
    amount: number;
  };
  tamagotchiEffect?: {
    stat: string;
    amount: number;
  };
}
