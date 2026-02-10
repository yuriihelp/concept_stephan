import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useReading } from '../context/ReadingContext';
import { books } from '../data/books';
import { ProgressBar } from '../components/ui/ProgressBar';
import { cn } from '../utils/helpers';

export function LibraryPage() {
  const navigate = useNavigate();
  const { state: game } = useGame();
  const { state: reading } = useReading();
  const [filter, setFilter] = useState<'all' | 'curriculum' | 'free'>('all');
  const [search, setSearch] = useState('');

  const filtered = books.filter(b => {
    if (filter === 'curriculum' && !b.isCurriculum) return false;
    if (filter === 'free' && b.isCurriculum) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase()) && !b.author.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const difficultyStars = (d: number) => '⭐'.repeat(d);

  return (
    <div className="page-container space-y-4">
      <h1 className="font-display text-2xl font-bold text-gray-800">Библиотека 📚</h1>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Поиск книги..."
        className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 focus:border-primary-400 outline-none text-sm"
      />

      {/* Filters */}
      <div className="flex gap-2">
        {([['all', 'Все'], ['curriculum', 'Школьная программа'], ['free', 'Свободное чтение']] as const).map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            className={cn(
              'px-3 py-1.5 rounded-xl text-xs font-bold transition-all',
              filter === val ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Book Grid */}
      <div className="space-y-3">
        {filtered.map(book => {
          const progress = reading.booksProgress[book.id];
          const isCompleted = progress?.completed;
          const hasQuiz = progress?.quizTaken;

          return (
            <button
              key={book.id}
              onClick={() => navigate(`/read/${book.id}`)}
              className="card-hover w-full text-left flex gap-4"
            >
              <div className="text-5xl flex-shrink-0 flex items-center justify-center w-16 h-16 bg-gray-50 rounded-xl">
                {book.coverEmoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm leading-tight">{book.title}</h3>
                    <p className="text-xs text-gray-500">{book.author}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs">{difficultyStars(book.difficulty)}</span>
                    {book.isCurriculum && (
                      <span className="badge-common text-[10px]">{book.grade} кл.</span>
                    )}
                  </div>
                </div>

                {progress && (
                  <div className="mt-2">
                    <ProgressBar
                      value={progress.chaptersRead}
                      max={progress.totalChapters}
                      color={isCompleted ? 'green' : 'purple'}
                      size="sm"
                    />
                    <div className="flex items-center gap-2 mt-1">
                      {isCompleted && <span className="text-[10px] font-bold text-accent-green">Прочитано ✓</span>}
                      {hasQuiz && <span className="text-[10px] font-bold text-secondary-600">Викторина: {progress.quizScore}%</span>}
                    </div>
                  </div>
                )}

                {!progress && (
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{book.description}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <span className="text-5xl block mb-3">📖</span>
          <p className="font-bold">Ничего не найдено</p>
        </div>
      )}
    </div>
  );
}
