interface ProgressBarProps {
  ratio: number;
  colorClass?: string;
  trackClass?: string;
  height?: string;
}

export const ProgressBar = ({ ratio, colorClass = 'bg-gold-500', trackClass = 'bg-night-700', height = 'h-2.5' }: ProgressBarProps) => {
  const pct = Math.max(0, Math.min(100, ratio * 100));
  return (
    <div className={`w-full overflow-hidden rounded-full ${trackClass} ${height}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${colorClass}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};
