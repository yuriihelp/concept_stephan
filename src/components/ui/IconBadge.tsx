import type { HabitColor } from '@/types';
import { colorClasses } from '@/utils/colors';

interface IconBadgeProps {
  icon: string;
  color: HabitColor;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9 text-lg',
  md: 'h-12 w-12 text-2xl',
  lg: 'h-16 w-16 text-3xl',
};

export const IconBadge = ({ icon, color, size = 'md' }: IconBadgeProps) => {
  const c = colorClasses(color);
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-2xl ${c.bgSoft} ${SIZE_CLASSES[size]}`}>
      <span>{icon}</span>
    </div>
  );
};
