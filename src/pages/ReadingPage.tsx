import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useReading } from '../context/ReadingContext';
import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { getBookById } from '../data/books';
import { getQuizByBookId } from '../data/quizzes';
import { ProgressBar } from '../components/ui/ProgressBar';
import { cn } from '../utils/helpers';

export function ReadingPage() {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const { state: reading, dispatch: readingDispatch } = useReading();
  const { dispatch: gameDispatch } = useGame();
  const { dispatch: avatarDispatch } = useAvatar();

  const book = bookId ? getBookById(bookId) : undefined;
  const progress = bookId ? reading.booksProgress[bookId] : undefined;
  const quiz = bookId ? getQuizByBookId(bookId) : undefined;

  const [chapterIndex, setChapterIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(!progress);

  useEffect(() => {
    if (progress) {
      setChapterIndex(Math.min(progress.chaptersRead, (book?.chapters.length ?? 1) - 1));
    }
  }, []);

  if (!book || !bookId) {
    return (
      <div className="page-container text-center py-20">
        <span className="text-5xl">📖</span>
        <p className="font-bold text-gray-500 mt-4">Книга не найдена</p>
        <button onClick={() => navigate('/library')} className="btn-primary mt-4">К библиотеке</button>
      </div>
    );
  }

  const startReading = () => {
    readingDispatch({ type: 'START_BOOK', bookId, totalChapters: book.chapters.length });
    readingDispatch({ type: 'SET_CURRENT_BOOK', bookId, chapter: 0 });
    setShowDetail(false);
    setChapterIndex(0);
  };

  const completeChapter = () => {
    readingDispatch({ type: 'READ_CHAPTER', bookId });
    avatarDispatch({ type: 'LEVEL_SKILL', skill: 'reading', amount: 2 });
    gameDispatch({ type: 'ADD_XP', amount: 10 });
    gameDispatch({ type: 'UPDATE_DAILY_TASK', taskId: 'read-pages', progress: book.chapters[chapterIndex].pageCount });

    if (chapterIndex + 1 < book.chapters.length) {
      setChapterIndex(chapterIndex + 1);
    }
  };

  const chapter = book.chapters[chapterIndex];
  const isLastChapter = chapterIndex === book.chapters.length - 1;
  const allRead = progress && progress.chaptersRead >= book.chapters.length;

  if (showDetail) {
    return (
      <div className="page-container space-y-6">
        <button onClick={() => navigate('/library')} className="text-sm text-primary-500 font-bold">
          ← Библиотека
        </button>
        <div className="text-center">
          <span className="text-7xl block mb-4">{book.coverEmoji}</span>
          <h1 className="font-display text-2xl font-bold text-gray-800">{book.title}</h1>
          <p className="text-gray-500 mt-1">{book.author}</p>
          <div className="flex justify-center gap-3 mt-3">
            <span className="badge-common">{book.genre}</span>
            {book.isCurriculum && <span className="badge-rare">{book.grade} класс</span>}
            <span className="badge-common">{'⭐'.repeat(book.difficulty)}</span>
          </div>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">{book.description}</p>
        <div className="card">
          <h3 className="font-bold text-sm text-gray-700 mb-2">Главы</h3>
          {book.chapters.map((ch, i) => (
            <div key={ch.id} className="flex items-center gap-2 py-2 border-b last:border-b-0 border-gray-100">
              <span className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                progress && i < progress.chaptersRead ? 'bg-accent-green text-white' : 'bg-gray-200 text-gray-500'
              )}>
                {i + 1}
              </span>
              <span className="text-sm text-gray-700">{ch.title}</span>
            </div>
          ))}
        </div>
        {!progress ? (
          <button onClick={startReading} className="btn-primary w-full text-lg">
            Начать читать 📖
          </button>
        ) : allRead ? (
          <div className="space-y-3">
            <div className="card bg-accent-green/10 text-center">
              <span className="text-4xl">🎉</span>
              <p className="font-bold text-accent-green mt-2">Книга прочитана!</p>
            </div>
            {quiz && !progress.quizTaken && (
              <button onClick={() => navigate(`/quiz/${bookId}`)} className="btn-secondary w-full text-lg">
                Пройти викторину 🎯
              </button>
            )}
            {progress.quizTaken && (
              <div className="card text-center">
                <p className="font-bold text-gray-600">Результат викторины: {progress.quizScore}%</p>
              </div>
            )}
          </div>
        ) : (
          <button onClick={() => setShowDetail(false)} className="btn-primary w-full text-lg">
            Продолжить чтение 📖
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Reading header */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-100 px-4 py-2">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button onClick={() => setShowDetail(true)} className="text-sm text-primary-500 font-bold">
            ← Назад
          </button>
          <span className="text-xs font-bold text-gray-500">
            Глава {chapterIndex + 1} из {book.chapters.length}
          </span>
          <div className="w-16">
            <ProgressBar value={chapterIndex + 1} max={book.chapters.length} color="green" size="sm" />
          </div>
        </div>
      </div>

      {/* Chapter content */}
      <div className="max-w-lg mx-auto px-6 py-8">
        <h2 className="font-display text-xl font-bold text-gray-800 mb-6">{chapter.title}</h2>
        <div className="text-gray-700 leading-relaxed text-base whitespace-pre-line font-body">
          {chapter.content}
        </div>
      </div>

      {/* Bottom actions */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur border-t border-gray-100 px-4 py-3">
        <div className="max-w-lg mx-auto flex gap-3">
          {chapterIndex > 0 && (
            <button
              onClick={() => setChapterIndex(chapterIndex - 1)}
              className="btn-outline flex-1"
            >
              ← Назад
            </button>
          )}
          {allRead && isLastChapter ? (
            quiz && !progress?.quizTaken ? (
              <button onClick={() => navigate(`/quiz/${bookId}`)} className="btn-secondary flex-1">
                Пройти викторину 🎯
              </button>
            ) : (
              <button onClick={() => navigate('/library')} className="btn-primary flex-1">
                В библиотеку 📚
              </button>
            )
          ) : (
            <button onClick={completeChapter} className="btn-primary flex-1">
              {isLastChapter ? 'Завершить книгу ✨' : 'Следующая глава →'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
