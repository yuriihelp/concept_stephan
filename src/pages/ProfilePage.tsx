import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { useReading } from '../context/ReadingContext';
import { AvatarDisplay } from '../components/avatar/AvatarDisplay';
import { ProgressBar } from '../components/ui/ProgressBar';
import { CoinDisplay } from '../components/ui/CoinDisplay';
import { achievementsList } from '../data/achievements';
import { xpProgress } from '../constants/gameBalance';
import { cn } from '../utils/helpers';

export function ProfilePage() {
  const { state: game } = useGame();
  const { state: avatar } = useAvatar();
  const { state: reading } = useReading();
  const { current, needed } = xpProgress(game.totalXP);

  const booksCompleted = Object.values(reading.booksProgress).filter(p => p.completed).length;
  const quizzesTaken = Object.values(reading.booksProgress).filter(p => p.quizTaken).length;

  return (
    <div className="page-container space-y-6">
      {/* Profile Header */}
      <div className="card bg-gradient-to-r from-primary-100 to-secondary-100 text-center">
        <div className="flex justify-center mb-3">
          <AvatarDisplay avatar={avatar} size="lg" animated />
        </div>
        <h1 className="font-display text-2xl font-bold text-gray-800">{game.playerName}</h1>
        <p className="text-sm text-gray-500">{game.grade} класс</p>
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="font-bold text-primary-600">Уровень {game.level}</span>
            <span className="text-gray-500">{current}/{needed} XP</span>
          </div>
          <ProgressBar value={current} max={needed} color="purple" size="md" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card text-center">
          <p className="text-2xl font-bold text-secondary-600">{game.coins}</p>
          <p className="text-xs text-gray-500">монет 🪙</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-primary-600">{booksCompleted}</p>
          <p className="text-xs text-gray-500">книг 📚</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-accent-green">{quizzesTaken}</p>
          <p className="text-xs text-gray-500">викторин 🎯</p>
        </div>
      </div>

      {/* Streak */}
      <div className="card text-center bg-gradient-to-r from-orange-50 to-red-50">
        <span className="text-4xl">🔥</span>
        <p className="font-display font-bold text-xl text-orange-600 mt-1">{game.dailyStreak}</p>
        <p className="text-xs text-gray-500">{game.dailyStreak === 1 ? 'день' : game.dailyStreak < 5 ? 'дня' : 'дней'} подряд</p>
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="section-title">Достижения 🏆</h3>
        <div className="grid grid-cols-2 gap-2">
          {achievementsList.map(ach => {
            const unlocked = game.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={cn(
                  'p-3 rounded-xl text-center transition-all',
                  unlocked ? 'bg-yellow-50 ring-1 ring-yellow-200' : 'bg-gray-50 opacity-60'
                )}
              >
                <span className="text-2xl block">{unlocked ? ach.emoji : '🔒'}</span>
                <p className="text-xs font-bold mt-1">{ach.name}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{ach.condition}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inventory count */}
      <div className="card">
        <h3 className="section-title">Статистика</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Всего опыта</span>
            <span className="font-bold">{game.totalXP} XP</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Предметов в инвентаре</span>
            <span className="font-bold">{avatar.inventory.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Прочитано книг</span>
            <span className="font-bold">{booksCompleted}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Пройдено викторин</span>
            <span className="font-bold">{quizzesTaken}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
