import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { GameState } from '../types';
import { gameReducer, GameAction, initialGameState } from '../reducers/gameReducer';

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | null>(null);

const STORAGE_KEY = 'reading-pet-game';

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...initialGameState, ...JSON.parse(saved) };
    } catch {}
    return initialGameState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
}
