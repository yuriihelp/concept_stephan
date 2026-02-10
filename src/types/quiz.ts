export type QuestionType = 'choice' | 'image' | 'sequence';

export interface Question {
  id: string;
  text: string;
  imageEmoji?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  type: QuestionType;
}

export interface Quiz {
  id: string;
  bookId: string;
  questions: Question[];
  difficulty: 1 | 2 | 3;
  rewardCoins: number;
  rewardXP: number;
}

export interface QuizResult {
  quizId: string;
  bookId: string;
  correctAnswers: number;
  totalQuestions: number;
  coinsEarned: number;
  xpEarned: number;
  skillBoosts: Record<string, number>;
  timestamp: string;
}
