import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AvatarState } from '../types';
import { avatarReducer, AvatarAction, initialAvatarState } from '../reducers/avatarReducer';

interface AvatarContextType {
  state: AvatarState;
  dispatch: React.Dispatch<AvatarAction>;
}

const AvatarContext = createContext<AvatarContextType | null>(null);

const STORAGE_KEY = 'reading-pet-avatar';

export function AvatarProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(avatarReducer, initialAvatarState, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...initialAvatarState, ...JSON.parse(saved) };
    } catch {}
    return initialAvatarState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  // Tamagotchi decay timer
  useEffect(() => {
    if (!state.id) return;
    const interval = setInterval(() => {
      dispatch({ type: 'DECAY_STATS', elapsed: 1 });
    }, 60000); // every minute
    return () => clearInterval(interval);
  }, [state.id]);

  return (
    <AvatarContext.Provider value={{ state, dispatch }}>
      {children}
    </AvatarContext.Provider>
  );
}

export function useAvatar() {
  const context = useContext(AvatarContext);
  if (!context) throw new Error('useAvatar must be used within AvatarProvider');
  return context;
}
