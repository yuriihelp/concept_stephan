const STORAGE_KEY = 'atlant_state_v1';

export const loadState = <T>(): T | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

export const saveState = <T>(state: T): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable (private mode) — silently skip, app still works in-memory
  }
};
