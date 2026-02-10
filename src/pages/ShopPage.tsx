import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { shopItems, getShopItemById } from '../data/shopItems';
import { CoinDisplay } from '../components/ui/CoinDisplay';
import { Modal } from '../components/ui/Modal';
import { cn } from '../utils/helpers';
import { ItemCategory, ShopItem } from '../types';

const categories: { key: string; label: string; emoji: string }[] = [
  { key: 'all', label: 'Все', emoji: '🏪' },
  { key: 'armor', label: 'Доспехи', emoji: '🛡️' },
  { key: 'accessory', label: 'Аксессуары', emoji: '💍' },
  { key: 'outfit', label: 'Одежда', emoji: '👗' },
  { key: 'food', label: 'Еда', emoji: '🍎' },
  { key: 'toy', label: 'Игрушки', emoji: '🧸' },
  { key: 'background', label: 'Фоны', emoji: '🌲' },
];

const rarityColors: Record<string, string> = {
  common: 'bg-gray-100 text-gray-600',
  rare: 'bg-sky-100 text-sky-700 ring-1 ring-sky-200',
  epic: 'bg-purple-100 text-purple-700 ring-1 ring-purple-300',
  legendary: 'bg-yellow-50 text-yellow-700 ring-2 ring-yellow-400 animate-pulse-glow',
};

export function ShopPage() {
  const { state: game, dispatch: gameDispatch } = useGame();
  const { state: avatar, dispatch: avatarDispatch } = useAvatar();
  const [tab, setTab] = useState<'shop' | 'inventory'>('shop');
  const [category, setCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const filtered = category === 'all'
    ? shopItems.filter(i => !avatar.inventory.includes(i.id))
    : shopItems.filter(i => i.category === category && !avatar.inventory.includes(i.id));

  const inventoryItems = avatar.inventory.map(id => getShopItemById(id)).filter(Boolean) as ShopItem[];

  const buyItem = (item: ShopItem) => {
    if (game.coins < item.price) return;
    gameDispatch({ type: 'ADD_COINS', amount: -item.price });
    avatarDispatch({ type: 'ADD_TO_INVENTORY', itemId: item.id });
    if (item.statBoost) {
      avatarDispatch({ type: 'LEVEL_SKILL', skill: item.statBoost.skill, amount: item.statBoost.amount });
    }
    setPurchaseSuccess(true);
    setTimeout(() => {
      setPurchaseSuccess(false);
      setSelectedItem(null);
    }, 1500);
  };

  const equipItem = (item: ShopItem) => {
    if (!item.equipSlot) return;
    const currentEquipped = avatar.equipped[item.equipSlot];
    if (currentEquipped === item.id) {
      avatarDispatch({ type: 'UNEQUIP_ITEM', slot: item.equipSlot });
    } else {
      avatarDispatch({ type: 'EQUIP_ITEM', slot: item.equipSlot, itemId: item.id });
    }
  };

  const useItem = (item: ShopItem) => {
    if (item.tamagotchiEffect) {
      const action = item.tamagotchiEffect.stat === 'hunger' ? 'FEED'
        : item.tamagotchiEffect.stat === 'happiness' ? 'PLAY'
        : item.tamagotchiEffect.stat === 'energy' ? 'REST'
        : 'WASH';
      avatarDispatch({ type: action, amount: item.tamagotchiEffect.amount });
    }
  };

  return (
    <div className="page-container space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-gray-800">Магазин 🛍️</h1>
        <CoinDisplay amount={game.coins} />
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(['shop', 'inventory'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'flex-1 py-2.5 rounded-2xl font-bold text-sm transition-all',
              tab === t ? 'bg-primary-500 text-white shadow-lg' : 'bg-gray-100 text-gray-600'
            )}
          >
            {t === 'shop' ? '🏪 Магазин' : `🎒 Инвентарь (${avatar.inventory.length})`}
          </button>
        ))}
      </div>

      {tab === 'shop' && (
        <>
          {/* Categories */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                className={cn(
                  'flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap',
                  category === cat.key ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                )}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-2 gap-3">
            {filtered.map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={cn('card-hover text-center', rarityColors[item.rarity])}
              >
                <span className="text-4xl block mb-2">{item.emoji}</span>
                <p className="font-bold text-sm leading-tight">{item.name}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  <span className="text-xs">🪙</span>
                  <span className={cn(
                    'font-bold text-sm',
                    game.coins >= item.price ? 'text-secondary-600' : 'text-accent-rose'
                  )}>{item.price}</span>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <span className="text-5xl block mb-3">🎁</span>
              <p className="font-bold">Все предметы куплены!</p>
            </div>
          )}
        </>
      )}

      {tab === 'inventory' && (
        <div className="grid grid-cols-2 gap-3">
          {inventoryItems.map(item => {
            const isEquipped = item.equipSlot && avatar.equipped[item.equipSlot] === item.id;
            const isConsumable = item.category === 'food' || item.category === 'toy';
            return (
              <div key={item.id} className={cn('card text-center relative', isEquipped && 'ring-2 ring-accent-green')}>
                {isEquipped && (
                  <span className="absolute top-2 right-2 text-xs bg-accent-green text-white px-1.5 py-0.5 rounded-full font-bold">
                    ✓
                  </span>
                )}
                <span className="text-4xl block mb-2">{item.emoji}</span>
                <p className="font-bold text-sm">{item.name}</p>
                {item.equipSlot && (
                  <button
                    onClick={() => equipItem(item)}
                    className={cn(
                      'mt-2 px-3 py-1 rounded-xl text-xs font-bold w-full',
                      isEquipped ? 'bg-gray-200 text-gray-600' : 'bg-primary-500 text-white'
                    )}
                  >
                    {isEquipped ? 'Снять' : 'Надеть'}
                  </button>
                )}
                {isConsumable && (
                  <button onClick={() => useItem(item)} className="mt-2 px-3 py-1 rounded-xl text-xs font-bold w-full bg-secondary-500 text-white">
                    Использовать
                  </button>
                )}
              </div>
            );
          })}
          {inventoryItems.length === 0 && (
            <div className="col-span-2 text-center py-12 text-gray-400">
              <span className="text-5xl block mb-3">🎒</span>
              <p className="font-bold">Инвентарь пуст</p>
              <p className="text-sm mt-1">Купи что-нибудь в магазине!</p>
            </div>
          )}
        </div>
      )}

      {/* Purchase Modal */}
      <Modal open={!!selectedItem} onClose={() => setSelectedItem(null)} title={selectedItem?.name}>
        {selectedItem && (
          <div className="text-center space-y-4">
            {purchaseSuccess ? (
              <div className="animate-scale-in">
                <span className="text-7xl block">🎉</span>
                <p className="font-bold text-accent-green text-xl mt-3">Куплено!</p>
              </div>
            ) : (
              <>
                <span className="text-7xl block">{selectedItem.emoji}</span>
                <p className="text-gray-600 text-sm">{selectedItem.description}</p>
                {selectedItem.statBoost && (
                  <p className="text-xs text-primary-600 font-bold">+{selectedItem.statBoost.amount} к навыку</p>
                )}
                {selectedItem.tamagotchiEffect && (
                  <p className="text-xs text-accent-green font-bold">+{selectedItem.tamagotchiEffect.amount} {selectedItem.tamagotchiEffect.stat}</p>
                )}
                <div className="flex items-center justify-center gap-2 text-xl">
                  <span>🪙</span>
                  <span className="font-bold">{selectedItem.price}</span>
                </div>
                <button
                  onClick={() => buyItem(selectedItem)}
                  disabled={game.coins < selectedItem.price}
                  className={cn('btn-primary w-full', game.coins < selectedItem.price && 'opacity-50 cursor-not-allowed')}
                >
                  {game.coins < selectedItem.price ? 'Не хватает монет 😢' : 'Купить! 🛒'}
                </button>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
