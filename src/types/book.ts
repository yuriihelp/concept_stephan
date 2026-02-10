export interface Chapter {
  id: string;
  title: string;
  content: string;
  pageCount: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  grade: number;
  genre: string;
  coverEmoji: string;
  description: string;
  chapters: Chapter[];
  difficulty: 1 | 2 | 3;
  isCurriculum: boolean;
}

export interface ReadingProgress {
  bookId: string;
  chaptersRead: number;
  totalChapters: number;
  completed: boolean;
  quizTaken: boolean;
  quizScore: number | null;
  lastReadDate: string;
}
