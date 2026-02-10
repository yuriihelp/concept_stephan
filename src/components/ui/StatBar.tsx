import { ProgressBar } from './ProgressBar';

interface StatBarProps {
  icon: string;
  label: string;
  value: number;
  color: string;
}

export function StatBar({ icon, label, value, color }: StatBarProps) {
  const getWarning = () => {
    if (value < 15) return 'animate-shake text-accent-rose';
    if (value < 30) return 'text-secondary-600';
    return '';
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`text-lg ${getWarning()}`}>{icon}</span>
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-0.5">
          <span className="font-semibold text-gray-600">{label}</span>
          <span className={`font-bold ${value < 20 ? 'text-accent-rose' : 'text-gray-500'}`}>{Math.round(value)}</span>
        </div>
        <ProgressBar value={value} max={100} color={color} size="sm" />
      </div>
    </div>
  );
}
