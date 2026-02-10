interface CoinDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'text-sm gap-1',
  md: 'text-base gap-1.5',
  lg: 'text-xl gap-2',
};

export function CoinDisplay({ amount, size = 'md' }: CoinDisplayProps) {
  return (
    <div className={`inline-flex items-center font-bold text-secondary-600 ${sizes[size]}`}>
      <span className="animate-bounce-slow">🪙</span>
      <span>{amount}</span>
    </div>
  );
}
