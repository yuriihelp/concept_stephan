import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { useReading } from '../context/ReadingContext';
import { getBookById } from '../data/books';
import { getQuizByBookId } from '../data/quizzes';
import { calculateQuizReward } from '../utils/calculations';
import { ProgressBar } from '../components/ui/ProgressBar';
import { cn } from '../utils/helpers';

type Phase = 'intro' | 'playing' | 'result';

export function QuizPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const { dispatch: gameDispatch } = useGame();
  const { dispatch: avatarDispatch } = useAvatar();
  const { dispatch: readingDispatch } = useReading();

  const book = bookId ? getBookById(bookId) : undefined;
  const quiz = bookId ? getQuizByBookId(bookId) : undefined;

  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  if (!book || !quiz || !bookId) {
    return (
      <div className="page-container text-center py-20">
        <span className="text-5xl">❓</span>
        <p className="font-bold text-gray-500 mt-4">Викторина не найдена</p>
        <button onClick={() => navigate('/library')} className="btn-primary mt-4">К библиотеке</button>
      </div>
    );
  }

  const question = quiz.questions[currentQ];
  const totalQ = quiz.questions.length;

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === question.correctIndex) {
      setScore(s => s + 1);
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowExplanation(false);
    if (currentQ + 1 < totalQ) {
      setCurrentQ(currentQ + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const finalScore = score + (selected === question.correctIndex ? 0 : 0); // score already updated
    const reward = calculateQuizReward(score, totalQ, quiz.difficulty);
    gameDispatch({ type: 'ADD_COINS', amount: reward.coins });
    gameDispatch({ type: 'ADD_XP', amount: reward.xp });
    gameDispatch({ type: 'UPDATE_DAILY_TASK', taskId: 'complete-quiz', progress: 1 });
    avatarDispatch({ type: 'LEVEL_SKILL', skill: 'comprehension', amount: 5 });
    avatarDispatch({ type: 'LEVEL_SKILL', skill: 'vocabulary', amount: 3 });
    readingDispatch({ type: 'SET_QUIZ_SCORE', bookId, score: Math.round((score / totalQ) * 100) });
    setPhase('result');
  };

  if (phase === 'intro') {
    return (
      <div className="page-container space-y-6 text-center">
        <button onClick={() => navigate(`/read/${bookId}`)} className="text-sm text-primary-500 font-bold self-start">
          ← Назад
        </button>
        <span className="text-7xl block">{book.coverEmoji}</span>
        <h1 className="font-display text-2xl font-bold text-gray-800">Викторина</h1>
        <p className="text-gray-600">по книге «{book.title}»</p>
        <div className="card">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary-600">{totalQ}</p>
              <p className="text-xs text-gray-500">вопросов</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-600">{quiz.rewardCoins}</p>
              <p className="text-xs text-gray-500">монет</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent-green">{quiz.rewardXP}</p>
              <p className="text-xs text-gray-500">XP</p>
            </div>
          </div>
        </div>
        <button onClick={() => setPhase('playing')} className="btn-primary w-full text-lg">
          Начать! 🎯
        </button>
      </div>
    );
  }

  if (phase === 'result') {
    const reward = calculateQuizReward(score, totalQ, quiz.difficulty);
    const pct = Math.round((score / totalQ) * 100);
    const emoji = pct === 100 ? '🏆' : pct >= 80 ? '🌟' : pct >= 50 ? '👍' : '💪';

    return (
      <div className="page-container space-y-6 text-center">
        <span className="text-7xl block animate-bounce-slow">{emoji}</span>
        <h1 className="font-display text-2xl font-bold text-gray-800">Результат</h1>
        <div className="card">
          <p className="text-4xl font-bold text-primary-600">{pct}%</p>
          <p className="text-gray-500 mt-1">{score} из {totalQ} правильно</p>
          <ProgressBar value={score} max={totalQ} color={pct >= 80 ? 'green' : 'yellow'} size="lg" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="card bg-secondary-50">
            <p className="text-2xl font-bold text-secondary-600">+{reward.coins}</p>
            <p className="text-xs text-gray-500">монет 🪙</p>
          </div>
          <div className="card bg-primary-50">
            <p className="text-2xl font-bold text-primary-600">+{reward.xp}</p>
            <p className="text-xs text-gray-500">опыта ⭐</p>
          </div>
        </div>
        <div className="card bg-accent-green/10">
          <p className="text-sm font-bold text-accent-green">Навыки улучшены!</p>
          <p className="text-xs text-gray-500 mt-1">Понимание +5, Словарный запас +3</p>
        </div>
        <button onClick={() => navigate('/')} className="btn-primary w-full">
          На главную 🏠
        </button>
      </div>
    );
  }

  return (
    <div className="page-container space-y-6">
      {/* Progress */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold text-gray-500">{currentQ + 1}/{totalQ}</span>
        <div className="flex-1">
          <ProgressBar value={currentQ + 1} max={totalQ} color="purple" size="sm" />
        </div>
        <span className="text-sm font-bold text-accent-green">{score} ✓</span>
      </div>

      {/* Question */}
      <div className="card">
        {question.imageEmoji && (
          <div className="text-center mb-4">
            <span className="text-6xl">{question.imageEmoji}</span>
          </div>
        )}
        <h2 className="font-display text-lg font-bold text-gray-800 text-center">{question.text}</h2>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((opt, idx) => {
          const isCorrect = idx === question.correctIndex;
          const isSelected = idx === selected;
          const revealed = selected !== null;

          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={revealed}
              className={cn(
                'w-full p-4 rounded-2xl text-left font-semibold transition-all',
                !revealed && 'bg-white border-2 border-gray-200 hover:border-primary-400 hover:bg-primary-50 active:scale-[0.98]',
                revealed && isCorrect && 'bg-accent-green/20 border-2 border-accent-green text-accent-green',
                revealed && isSelected && !isCorrect && 'bg-accent-rose/20 border-2 border-accent-rose text-accent-rose animate-shake',
                revealed && !isSelected && !isCorrect && 'bg-gray-50 border-2 border-gray-200 opacity-50',
              )}
            >
              <span className="flex items-center gap-3">
                <span className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                  !revealed && 'bg-gray-100 text-gray-500',
                  revealed && isCorrect && 'bg-accent-green text-white',
                  revealed && isSelected && !isCorrect && 'bg-accent-rose text-white',
                )}>
                  {revealed && isCorrect ? '✓' : revealed && isSelected ? '✗' : String.fromCharCode(65 + idx)}
                </span>
                {opt}
              </span>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="card bg-blue-50 animate-slide-up">
          <p className="text-sm text-blue-700 font-semibold">💡 {question.explanation}</p>
          <button onClick={nextQuestion} className="btn-primary w-full mt-3">
            {currentQ + 1 < totalQ ? 'Следующий вопрос →' : 'Завершить 🎉'}
          </button>
        </div>
      )}
    </div>
  );
}
