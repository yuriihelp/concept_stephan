import { useAvatar } from '../context/AvatarContext';
import { AvatarDisplay } from '../components/avatar/AvatarDisplay';
import { ProgressBar } from '../components/ui/ProgressBar';
import { StatBar } from '../components/ui/StatBar';
import { getShopItemById } from '../data/shopItems';
import { cn } from '../utils/helpers';

const skillLabels: Record<string, { label: string; emoji: string; color: string }> = {
  reading: { label: 'Чтение', emoji: '📖', color: 'purple' },
  vocabulary: { label: 'Словарный запас', emoji: '📝', color: 'blue' },
  comprehension: { label: 'Понимание', emoji: '🧠', color: 'green' },
  speed: { label: 'Скорость', emoji: '⚡', color: 'yellow' },
  creativity: { label: 'Творчество', emoji: '🎨', color: 'orange' },
};

const equipSlotLabels: Record<string, { label: string; emoji: string }> = {
  head: { label: 'Голова', emoji: '🎩' },
  body: { label: 'Тело', emoji: '👕' },
  legs: { label: 'Ноги', emoji: '👖' },
  accessory: { label: 'Аксессуар', emoji: '💍' },
  pet: { label: 'Питомец', emoji: '🐾' },
};

export function AvatarPage() {
  const { state: avatar, dispatch } = useAvatar();

  const unequip = (slot: string) => {
    dispatch({ type: 'UNEQUIP_ITEM', slot });
  };

  return (
    <div className="page-container space-y-6">
      <h1 className="font-display text-2xl font-bold text-gray-800">Мой персонаж</h1>

      {/* Avatar Display */}
      <div className="card bg-gradient-to-b from-primary-50 to-white text-center">
        <div className="flex justify-center mb-3">
          <AvatarDisplay avatar={avatar} size="xl" animated showItems />
        </div>
        <h2 className="font-display text-xl font-bold text-gray-800">{avatar.name}</h2>
      </div>

      {/* Equipment Slots */}
      <div className="card">
        <h3 className="section-title">Снаряжение 🛡️</h3>
        <div className="grid grid-cols-5 gap-2">
          {Object.entries(equipSlotLabels).map(([slot, info]) => {
            const itemId = avatar.equipped[slot as keyof typeof avatar.equipped];
            const item = itemId ? getShopItemById(itemId) : null;
            return (
              <button
                key={slot}
                onClick={() => itemId && unequip(slot)}
                className={cn(
                  'flex flex-col items-center p-2 rounded-xl transition-all',
                  item ? 'bg-primary-50 ring-1 ring-primary-200' : 'bg-gray-50'
                )}
              >
                <span className="text-2xl">{item?.emoji || info.emoji}</span>
                <span className="text-[9px] font-bold text-gray-500 mt-1">{info.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="card">
        <h3 className="section-title">Состояние</h3>
        <div className="space-y-3">
          <StatBar icon="🍔" label="Сытость" value={avatar.tamagotchi.hunger} color="orange" />
          <StatBar icon="😊" label="Счастье" value={avatar.tamagotchi.happiness} color="yellow" />
          <StatBar icon="⚡" label="Энергия" value={avatar.tamagotchi.energy} color="blue" />
          <StatBar icon="✨" label="Чистота" value={avatar.tamagotchi.cleanliness} color="green" />
        </div>
      </div>

      {/* Skills */}
      <div className="card">
        <h3 className="section-title">Навыки 📊</h3>
        <div className="space-y-3">
          {Object.entries(avatar.skills).map(([skill, value]) => {
            const info = skillLabels[skill];
            if (!info) return null;
            return (
              <div key={skill}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-bold text-gray-600">{info.emoji} {info.label}</span>
                  <span className="font-bold text-gray-500">{value}/100</span>
                </div>
                <ProgressBar value={value} max={100} color={info.color} size="sm" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
