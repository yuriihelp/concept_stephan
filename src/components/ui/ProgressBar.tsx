import { cn } from '../../utils/helpers';

interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

const sizeClasses = { sm: 'h-2', md: 'h-3', lg: 'h-4' };

const colorMap: Record<string, string> = {
  green: 'bg-accent-green',
  red: 'bg-accent-rose',
  blue: 'bg-accent-sky',
  yellow: 'bg-secondary-400',
  purple: 'bg-primary-500',
  orange: 'bg-accent-orange',
};

export function ProgressBar({ value, max, color = 'purple', size = 'md', showLabel, label, animated = true }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const bgClass = colorMap[color] || 'bg-primary-500';

  return (
    <div>
      {(showLabel || label) && (
        <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
          <span>{label || ''}</span>
          {showLabel && <span>{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={cn('stat-bar', sizeClasses[size])}>
        <div
          className={cn('stat-bar-fill', bgClass, animated && 'transition-all duration-700 ease-out')}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
