import type { ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export const Modal = ({ open, onClose, title, children }: ModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-night-950/70 animate-scale-in" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md max-h-[85vh] overflow-y-auto rounded-t-3xl bg-night-800 p-5 pb-8 safe-bottom animate-slide-up">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-night-600" />
        {title && <h2 className="mb-4 font-display text-lg font-bold text-night-50">{title}</h2>}
        {children}
      </div>
    </div>
  );
};
