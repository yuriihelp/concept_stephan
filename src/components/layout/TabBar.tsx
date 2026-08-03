import { NavLink } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

const TABS = [
  { to: ROUTES.home, icon: '🏠', label: 'Главная' },
  { to: ROUTES.habits, icon: '✅', label: 'Привычки' },
  { to: ROUTES.goals, icon: '🚩', label: 'Цели' },
  { to: ROUTES.notes, icon: '🗒️', label: 'Заметки' },
  { to: ROUTES.profile, icon: '🗿', label: 'Профиль' },
];

export const TabBar = () => (
  <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-night-700 bg-night-800/95 backdrop-blur safe-bottom">
    <div className="mx-auto flex max-w-md items-stretch justify-between px-2 pt-1.5">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === ROUTES.home}
          className={({ isActive }) =>
            `flex flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-semibold transition-colors ${
              isActive ? 'text-gold-400' : 'text-night-300'
            }`
          }
        >
          <span className="text-xl leading-none">{tab.icon}</span>
          {tab.label}
        </NavLink>
      ))}
    </div>
  </nav>
);
