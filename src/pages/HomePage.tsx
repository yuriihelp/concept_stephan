import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { useReading } from '../context/ReadingContext';
import { AvatarDisplay } from '../components/avatar/AvatarDisplay';
import { StatBar } from '../components/ui/StatBar';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { getBookById } from '../data/books';
import { cn } from '../utils/helpers';

export function HomePage() {
  const { state: game, dispatch: gameDispatch } = useGame();
  const { state: avatar, dispatch: avatarDispatch } = useAvatar();
  const { state: reading } = useReading();
  const navigate = useNavigate();

  const handleFeed = () => {
    const foodInInventory = avatar.inventory.find(id => id.startsWith('food-'));
    if (foodInInventory) {
      avatarDispatch({ type: 'FEED', amount: 25 });
      gameDispatch({ type: 'UPDATE_DAILY_TASK', taskId: 'feed-avatar', progress: 1 });
    } else {
      avatarDispatch({ type: 'FEED', amount: 10 });
      gameDispatch({ type: 'UPDATE_DAILY_TASK', taskId: 'feed-avatar', progress: 1 });
    }
  };

  const handlePlay = () => avatarDispatch({ type: 'PLAY', amount: 20 });
  const handleWash = () => avatarDispatch({ type: 'WASH', amount: 30 });
  const handleRest = () => avatarDispatch({ type: 'REST', amount: 25 });

  const lastBook = reading.currentBookId ? getBookById(reading.currentBookId) : null;
  const lastBookProgress = reading.currentBookId ? reading.booksProgress[reading.currentBookId] : null;

  return (
    <div className="page-container space-y-6">
      {/* Avatar Room */}
      <div className="card bg-gradient-to-b from-primary-50 to-white text-center">
        <h2 className="font-display font-bold text-lg text-gray-700 mb-2">
          {avatar.name || 'Мой питомец'}
        </h2>

        <div className="flex justify-center mb-4">
          <AvatarDisplay avatar={avatar} size="xl" animated showItems />
        </div>

        {/* Tamagotchi Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <StatBar icon="🍔" label="Сытость" value={avatar.tamagotchi.hunger} color="orange" />
          <StatBar icon="😊" label="Счастье" value={avatar.tamagotchi.happiness} color="yellow" />
          <StatBar icon="⚡" label="Энергия" value={avatar.tamagotchi.energy} color="blue" />
          <StatBar icon="✨" label="Чистота" value={avatar.tamagotchi.cleanliness} color="green" />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { emoji: '🍎', label: 'Покормить', action: handleFeed, color: 'bg-orange-100 hover:bg-orange-200' },
            { emoji: '🎾', label: 'Играть', action: handlePlay, color: 'bg-yellow-100 hover:bg-yellow-200' },
            { emoji: '🛁', label: 'Помыть', action: handleWash, color: 'bg-blue-100 hover:bg-blue-200' },
            { emoji: '😴', label: 'Спать', action: handleRest, color: 'bg-purple-100 hover:bg-purple-200' },
          ].map(btn => (
            <button
              key={btn.label}
              onClick={btn.action}
              className={cn('flex flex-col items-center p-2 rounded-xl transition-all active:scale-90', btn.color)}
            >
              <span className="text-2xl">{btn.emoji}</span>
              <span className="text-[10px] font-bold text-gray-600 mt-0.5">{btn.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Daily Tasks */}
      <div className="card">
        <h3 className="section-title">Ежедневные задания 📋</h3>
        <div className="space-y-2">
          {game.dailyTasks.map(task => (
            <div key={task.id} className="flex items-center gap-3 p-2 rounded-xl bg-gray-50">
              <span className={cn(
                'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                task.completed ? 'bg-accent-green text-white' : 'bg-gray-200 text-gray-400'
              )}>
                {task.completed ? '✓' : '○'}
              </span>
              <div className="flex-1">
                <span className={cn('text-sm font-semibold', task.completed && 'line-through text-gray-400')}>
                  {task.description}
                </span>
                {!task.completed && (
                  <div className="mt-1">
                    <ProgressBar value={task.current} max={task.target} color="green" size="sm" />
                  </div>
                )}
              </div>
              <span className="text-xs font-bold text-secondary-600">+{task.rewardCoins} 🪙</span>
            </div>
          ))}
        </div>
      </div>

      {/* Continue Reading */}
      {lastBook && lastBookProgress && !lastBookProgress.completed && (
        <button
          onClick={() => navigate(`/read/${lastBook.id}`)}
          className="card-hover w-full text-left"
        >
          <h3 className="section-title">Продолжить чтение 📖</h3>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{lastBook.coverEmoji}</span>
            <div className="flex-1">
              <p className="font-bold text-gray-800">{lastBook.title}</p>
              <p className="text-xs text-gray-500">{lastBook.author}</p>
              <div className="mt-1">
                <ProgressBar
                  value={lastBookProgress.chaptersRead}
                  max={lastBookProgress.totalChapters}
                  color="green"
                  size="sm"
                  showLabel
                />
              </div>
            </div>
          </div>
        </button>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => navigate('/library')} className="card-hover text-center py-4">
          <span className="text-3xl block mb-1">📚</span>
          <span className="font-bold text-sm text-gray-700">Библиотека</span>
        </button>
        <button onClick={() => navigate('/games')} className="card-hover text-center py-4">
          <span className="text-3xl block mb-1">🎮</span>
          <span className="font-bold text-sm text-gray-700">Мини-игры</span>
        </button>
      </div>

      {/* Streak */}
      {game.dailyStreak > 0 && (
        <div className="card bg-gradient-to-r from-secondary-50 to-accent-green/10 text-center">
          <span className="text-3xl">🔥</span>
          <p className="font-display font-bold text-lg text-secondary-700">
            {game.dailyStreak} {game.dailyStreak === 1 ? 'день' : game.dailyStreak < 5 ? 'дня' : 'дней'} подряд!
          </p>
        </div>
      )}
    </div>
  );
}
