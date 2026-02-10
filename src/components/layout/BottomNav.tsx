import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '../../utils/helpers';

const tabs = [
  { path: '/', icon: '🏠', label: 'Дом' },
  { path: '/library', icon: '📚', label: 'Книги' },
  { path: '/games', icon: '🎮', label: 'Игры' },
  { path: '/shop', icon: '🛍️', label: 'Магазин' },
  { path: '/profile', icon: '👤', label: 'Профиль' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-white/30">
      <div className="max-w-lg mx-auto flex">
        {tabs.map(tab => {
          const active = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={cn(
                'flex-1 flex flex-col items-center py-2 gap-0.5 transition-all duration-200',
                active ? 'text-primary-600 scale-105' : 'text-gray-400 hover:text-gray-600'
              )}
            >
              <span className={cn('text-xl', active && 'animate-bounce-slow')}>{tab.icon}</span>
              <span className="text-[10px] font-bold">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
