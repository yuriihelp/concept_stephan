import { ReadingProgress } from '../types';

export interface ReadingState {
  currentBookId: string | null;
  currentChapter: number;
  booksProgress: Record<string, ReadingProgress>;
  totalBooksCompleted: number;
}

export type ReadingAction =
  | { type: 'START_BOOK'; bookId: string; totalChapters: number }
  | { type: 'READ_CHAPTER'; bookId: string }
  | { type: 'COMPLETE_BOOK'; bookId: string }
  | { type: 'SET_QUIZ_SCORE'; bookId: string; score: number }
  | { type: 'SET_CURRENT_BOOK'; bookId: string | null; chapter?: number }
  | { type: 'LOAD_STATE'; state: ReadingState };

export const initialReadingState: ReadingState = {
  currentBookId: null,
  currentChapter: 0,
  booksProgress: {},
  totalBooksCompleted: 0,
};

export function readingReducer(state: ReadingState, action: ReadingAction): ReadingState {
  switch (action.type) {
    case 'START_BOOK': {
      if (state.booksProgress[action.bookId]) return state;
      return {
        ...state,
        currentBookId: action.bookId,
        currentChapter: 0,
        booksProgress: {
          ...state.booksProgress,
          [action.bookId]: {
            bookId: action.bookId,
            chaptersRead: 0,
            totalChapters: action.totalChapters,
            completed: false,
            quizTaken: false,
            quizScore: null,
            lastReadDate: new Date().toISOString().split('T')[0],
          },
        },
      };
    }

    case 'READ_CHAPTER': {
      const progress = state.booksProgress[action.bookId];
      if (!progress) return state;
      const chaptersRead = progress.chaptersRead + 1;
      const completed = chaptersRead >= progress.totalChapters;
      return {
        ...state,
        currentChapter: chaptersRead,
        booksProgress: {
          ...state.booksProgress,
          [action.bookId]: {
            ...progress,
            chaptersRead,
            completed,
            lastReadDate: new Date().toISOString().split('T')[0],
          },
        },
        totalBooksCompleted: completed
          ? state.totalBooksCompleted + 1
          : state.totalBooksCompleted,
      };
    }

    case 'COMPLETE_BOOK': {
      const progress = state.booksProgress[action.bookId];
      if (!progress) return state;
      return {
        ...state,
        booksProgress: {
          ...state.booksProgress,
          [action.bookId]: {
            ...progress,
            completed: true,
            chaptersRead: progress.totalChapters,
            lastReadDate: new Date().toISOString().split('T')[0],
          },
        },
      };
    }

    case 'SET_QUIZ_SCORE': {
      const progress = state.booksProgress[action.bookId];
      if (!progress) return state;
      return {
        ...state,
        booksProgress: {
          ...state.booksProgress,
          [action.bookId]: {
            ...progress,
            quizTaken: true,
            quizScore: action.score,
          },
        },
      };
    }

    case 'SET_CURRENT_BOOK':
      return {
        ...state,
        currentBookId: action.bookId,
        currentChapter: action.chapter ?? 0,
      };

    case 'LOAD_STATE':
      return action.state;

    default:
      return state;
  }
}
