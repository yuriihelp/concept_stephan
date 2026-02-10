import { ShopItem } from '../types';

export const shopItems: ShopItem[] = [
  // Armor
  { id: 'armor-iron', name: 'Железные доспехи', description: 'Крепкая защита для настоящего рыцаря', category: 'armor', equipSlot: 'body', price: 100, rarity: 'common', emoji: '🛡️', statBoost: { skill: 'comprehension', amount: 3 } },
  { id: 'armor-gold', name: 'Золотые доспехи', description: 'Сияющая броня великого героя', category: 'armor', equipSlot: 'body', price: 300, rarity: 'rare', emoji: '✨', statBoost: { skill: 'comprehension', amount: 5 } },
  { id: 'armor-diamond', name: 'Алмазные доспехи', description: 'Легендарная непробиваемая броня', category: 'armor', equipSlot: 'body', price: 800, rarity: 'legendary', emoji: '💎', statBoost: { skill: 'comprehension', amount: 10 } },
  { id: 'armor-magic', name: 'Магический плащ', description: 'Плащ невидимости из сказки', category: 'armor', equipSlot: 'body', price: 500, rarity: 'epic', emoji: '🧥', statBoost: { skill: 'creativity', amount: 7 } },

  // Headgear
  { id: 'hat-wizard', name: 'Шляпа волшебника', description: 'Остроконечная шляпа мага', category: 'accessory', equipSlot: 'head', price: 80, rarity: 'common', emoji: '🧙', statBoost: { skill: 'vocabulary', amount: 3 } },
  { id: 'crown-gold', name: 'Золотая корона', description: 'Корона для настоящего короля', category: 'accessory', equipSlot: 'head', price: 250, rarity: 'rare', emoji: '👑', statBoost: { skill: 'reading', amount: 5 } },
  { id: 'crown-flower', name: 'Венок из цветов', description: 'Красивый венок из полевых цветов', category: 'accessory', equipSlot: 'head', price: 60, rarity: 'common', emoji: '💐', statBoost: { skill: 'creativity', amount: 2 } },
  { id: 'hat-pirate', name: 'Пиратская шляпа', description: 'Треуголка отважного пирата', category: 'accessory', equipSlot: 'head', price: 120, rarity: 'rare', emoji: '🏴‍☠️', statBoost: { skill: 'speed', amount: 4 } },
  { id: 'tiara', name: 'Тиара принцессы', description: 'Изящная тиара с камнями', category: 'accessory', equipSlot: 'head', price: 200, rarity: 'rare', emoji: '👸', statBoost: { skill: 'vocabulary', amount: 5 } },

  // Accessories
  { id: 'glasses-smart', name: 'Умные очки', description: 'Очки мудрого учёного', category: 'accessory', equipSlot: 'accessory', price: 50, rarity: 'common', emoji: '👓', statBoost: { skill: 'reading', amount: 3 } },
  { id: 'sword-hero', name: 'Меч героя', description: 'Волшебный меч храброго воина', category: 'accessory', equipSlot: 'accessory', price: 150, rarity: 'rare', emoji: '⚔️', statBoost: { skill: 'speed', amount: 5 } },
  { id: 'wand-magic', name: 'Волшебная палочка', description: 'Палочка для заклинаний', category: 'accessory', equipSlot: 'accessory', price: 200, rarity: 'rare', emoji: '🪄', statBoost: { skill: 'creativity', amount: 5 } },
  { id: 'bow-ribbon', name: 'Атласный бант', description: 'Красивый бантик для модника', category: 'accessory', equipSlot: 'accessory', price: 40, rarity: 'common', emoji: '🎀', statBoost: { skill: 'happiness', amount: 2 } },
  { id: 'necklace-star', name: 'Звёздный кулон', description: 'Кулон со звёздным камнем', category: 'accessory', equipSlot: 'accessory', price: 350, rarity: 'epic', emoji: '⭐', statBoost: { skill: 'vocabulary', amount: 7 } },
  { id: 'shield-dragon', name: 'Щит дракона', description: 'Щит из драконьей чешуи', category: 'accessory', equipSlot: 'accessory', price: 400, rarity: 'epic', emoji: '🐉', statBoost: { skill: 'comprehension', amount: 8 } },
  { id: 'wings-fairy', name: 'Крылья феи', description: 'Волшебные крылья для полёта', category: 'accessory', equipSlot: 'accessory', price: 600, rarity: 'legendary', emoji: '🧚', statBoost: { skill: 'creativity', amount: 10 } },

  // Outfits
  { id: 'dress-princess', name: 'Платье принцессы', description: 'Пышное розовое платье', category: 'outfit', equipSlot: 'body', price: 180, rarity: 'rare', emoji: '👗', statBoost: { skill: 'creativity', amount: 4 } },
  { id: 'cape-hero', name: 'Плащ супергероя', description: 'Красный плащ с молнией', category: 'outfit', equipSlot: 'body', price: 160, rarity: 'rare', emoji: '🦸', statBoost: { skill: 'speed', amount: 4 } },
  { id: 'scarf-winter', name: 'Зимний шарфик', description: 'Тёплый вязаный шарф', category: 'outfit', equipSlot: 'body', price: 30, rarity: 'common', emoji: '🧣', statBoost: { skill: 'reading', amount: 1 } },

  // Food
  { id: 'food-apple', name: 'Яблоко', description: 'Сочное красное яблоко', category: 'food', price: 10, rarity: 'common', emoji: '🍎', tamagotchiEffect: { stat: 'hunger', amount: 15 } },
  { id: 'food-cake', name: 'Торт', description: 'Праздничный торт со свечками', category: 'food', price: 30, rarity: 'common', emoji: '🎂', tamagotchiEffect: { stat: 'hunger', amount: 30 } },
  { id: 'food-pizza', name: 'Пицца', description: 'Горячая пицца с сыром', category: 'food', price: 20, rarity: 'common', emoji: '🍕', tamagotchiEffect: { stat: 'hunger', amount: 25 } },
  { id: 'food-icecream', name: 'Мороженое', description: 'Шоколадное мороженое', category: 'food', price: 15, rarity: 'common', emoji: '🍦', tamagotchiEffect: { stat: 'happiness', amount: 15 } },
  { id: 'food-magic-potion', name: 'Волшебное зелье', description: 'Восстанавливает все силы', category: 'food', price: 100, rarity: 'epic', emoji: '🧪', tamagotchiEffect: { stat: 'energy', amount: 50 } },

  // Toys
  { id: 'toy-ball', name: 'Мячик', description: 'Яркий мячик для игр', category: 'toy', price: 15, rarity: 'common', emoji: '⚽', tamagotchiEffect: { stat: 'happiness', amount: 20 } },
  { id: 'toy-teddy', name: 'Плюшевый мишка', description: 'Мягкий и пушистый друг', category: 'toy', price: 40, rarity: 'common', emoji: '🧸', tamagotchiEffect: { stat: 'happiness', amount: 25 } },
  { id: 'toy-kite', name: 'Воздушный змей', description: 'Летает высоко в небе', category: 'toy', price: 35, rarity: 'common', emoji: '🪁', tamagotchiEffect: { stat: 'happiness', amount: 20 } },
  { id: 'toy-robot', name: 'Робот-друг', description: 'Маленький робот-компаньон', category: 'toy', price: 200, rarity: 'rare', emoji: '🤖', tamagotchiEffect: { stat: 'happiness', amount: 40 } },

  // Backgrounds
  { id: 'bg-forest', name: 'Волшебный лес', description: 'Фон с волшебным лесом', category: 'background', price: 100, rarity: 'common', emoji: '🌲' },
  { id: 'bg-castle', name: 'Замок', description: 'Фон с красивым замком', category: 'background', price: 200, rarity: 'rare', emoji: '🏰' },
  { id: 'bg-space', name: 'Космос', description: 'Фон с звёздным небом', category: 'background', price: 300, rarity: 'epic', emoji: '🌌' },
  { id: 'bg-underwater', name: 'Подводный мир', description: 'Фон с подводным миром', category: 'background', price: 250, rarity: 'rare', emoji: '🐠' },
];

export function getShopItemById(id: string): ShopItem | undefined {
  return shopItems.find(i => i.id === id);
}

export function getShopItemsByCategory(category: string): ShopItem[] {
  if (category === 'all') return shopItems;
  return shopItems.filter(i => i.category === category);
}
