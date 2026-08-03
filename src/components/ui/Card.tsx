import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Card = ({ className = '', children, ...rest }: CardProps) => (
  <div className={`rounded-3xl bg-night-800 p-4 shadow-card ${className}`} {...rest}>
    {children}
  </div>
);
