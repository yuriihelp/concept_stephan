import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { readingReducer, ReadingAction, ReadingState, initialReadingState } from '../reducers/readingReducer';

interface ReadingContextType {
  state: ReadingState;
  dispatch: React.Dispatch<ReadingAction>;
}

const ReadingContext = createContext<ReadingContextType | null>(null);

const STORAGE_KEY = 'reading-pet-reading';

export function ReadingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(readingReducer, initialReadingState, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...initialReadingState, ...JSON.parse(saved) };
    } catch {}
    return initialReadingState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  return (
    <ReadingContext.Provider value={{ state, dispatch }}>
      {children}
    </ReadingContext.Provider>
  );
}

export function useReading() {
  const context = useContext(ReadingContext);
  if (!context) throw new Error('useReading must be used within ReadingProvider');
  return context;
}
