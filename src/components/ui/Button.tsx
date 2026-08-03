import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: 'bg-gold-500 text-night-900 hover:bg-gold-400 active:scale-95 shadow-glow',
  secondary: 'bg-night-700 text-night-50 hover:bg-night-600 active:scale-95',
  ghost: 'bg-transparent text-night-100 hover:bg-night-800 active:scale-95',
  danger: 'bg-ember-500/15 text-ember-400 hover:bg-ember-500/25 active:scale-95',
};

export const Button = ({ variant = 'primary', className = '', children, ...rest }: ButtonProps) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-display font-semibold text-sm transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${className}`}
    {...rest}
  >
    {children}
  </button>
);
