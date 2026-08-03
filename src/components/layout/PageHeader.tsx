import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export const PageHeader = ({ title, subtitle, action }: PageHeaderProps) => (
  <div className="mb-4 flex items-start justify-between gap-3 safe-top">
    <div>
      <h1 className="font-display text-2xl font-bold text-night-50">{title}</h1>
      {subtitle && <p className="mt-0.5 text-sm text-night-300">{subtitle}</p>}
    </div>
    {action}
  </div>
);
