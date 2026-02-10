import { AvatarState } from '../../types';
import { getAvatarExpression } from '../../utils/calculations';
import { getShopItemById } from '../../data/shopItems';
import { cn } from '../../utils/helpers';

interface AvatarDisplayProps {
  avatar: AvatarState;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  showItems?: boolean;
}

const sizeMap = { sm: 60, md: 100, lg: 160, xl: 220 };
const containerSizes = { sm: 'w-16 h-20', md: 'w-28 h-32', lg: 'w-44 h-52', xl: 'w-60 h-72' };

const avatarBodies: Record<string, { body: string; ears?: string }> = {
  'human-boy': { body: '👦' },
  'human-girl': { body: '👧' },
  cat: { body: '🐱', ears: '😸' },
  dragon: { body: '🐉' },
  fox: { body: '🦊' },
  robot: { body: '🤖' },
};

const expressionEmojis: Record<string, string> = {
  happy: '😊',
  hungry: '😋',
  sad: '😢',
  sleepy: '😴',
  excited: '🤩',
};

export function AvatarDisplay({ avatar, size = 'md', animated = true, showItems = true }: AvatarDisplayProps) {
  const expression = getAvatarExpression(avatar.tamagotchi);
  const avatarInfo = avatarBodies[avatar.type] || avatarBodies.cat;
  const fontSize = sizeMap[size];

  const equippedItems = showItems
    ? Object.values(avatar.equipped).filter(Boolean).map(id => getShopItemById(id!))
    : [];

  return (
    <div className={cn('relative flex flex-col items-center justify-center', containerSizes[size])}>
      {/* Background glow */}
      <div
        className="absolute inset-0 rounded-full opacity-20 blur-xl"
        style={{ backgroundColor: avatar.appearance.bodyColor }}
      />

      {/* Main avatar body */}
      <div
        className={cn('relative z-10', animated && 'animate-float')}
        style={{ fontSize: fontSize * 0.6 }}
      >
        {/* Equipped head item */}
        {showItems && avatar.equipped.head && (
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 z-20" style={{ fontSize: fontSize * 0.25 }}>
            {getShopItemById(avatar.equipped.head)?.emoji}
          </span>
        )}

        {/* Body */}
        <span>{avatarInfo.body}</span>

        {/* Expression overlay */}
        <span className="absolute -bottom-1 right-0" style={{ fontSize: fontSize * 0.2 }}>
          {expressionEmojis[expression]}
        </span>
      </div>

      {/* Equipped items below */}
      {showItems && equippedItems.length > 0 && (
        <div className="flex gap-0.5 mt-1" style={{ fontSize: fontSize * 0.15 }}>
          {equippedItems.map((item, i) => item && (
            <span key={i} title={item.name}>{item.emoji}</span>
          ))}
        </div>
      )}
    </div>
  );
}
