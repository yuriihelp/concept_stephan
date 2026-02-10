import { useGame } from '../../context/GameContext';
import { useAvatar } from '../../context/AvatarContext';
import { CoinDisplay } from '../ui/CoinDisplay';
import { ProgressBar } from '../ui/ProgressBar';
import { xpProgress } from '../../constants/gameBalance';
import { getAvatarExpression } from '../../utils/calculations';
import { useNavigate } from 'react-router-dom';

const avatarEmojis: Record<string, string> = {
  'human-boy': '👦',
  'human-girl': '👧',
  cat: '🐱',
  dragon: '🐉',
  fox: '🦊',
  robot: '🤖',
};

export function TopBar() {
  const { state: game } = useGame();
  const { state: avatar } = useAvatar();
  const navigate = useNavigate();
  const { current, needed } = xpProgress(game.totalXP);
  const expression = getAvatarExpression(avatar.tamagotchi);

  const expressionEmoji = expression === 'happy' ? '' : expression === 'hungry' ? '😋' : expression === 'sad' ? '😢' : '😴';

  return (
    <div className="sticky top-0 z-40 glass border-b border-white/30">
      <div className="max-w-lg mx-auto px-4 py-2 flex items-center gap-3">
        <button
          onClick={() => navigate('/avatar')}
          className="relative w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-xl hover:scale-110 transition-transform"
        >
          {avatarEmojis[avatar.type] || '🐱'}
          {expressionEmoji && (
            <span className="absolute -bottom-1 -right-1 text-xs">{expressionEmoji}</span>
          )}
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-xs font-bold text-primary-600">Ур. {game.level}</span>
            <span className="text-xs text-gray-500">{current}/{needed} XP</span>
          </div>
          <ProgressBar value={current} max={needed} color="purple" size="sm" />
        </div>

        <CoinDisplay amount={game.coins} size="sm" />
      </div>
    </div>
  );
}
