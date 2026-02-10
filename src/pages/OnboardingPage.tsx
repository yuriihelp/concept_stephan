import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { AvatarType } from '../types';
import { generateId, cn } from '../utils/helpers';

const avatarOptions: { type: AvatarType; emoji: string; label: string }[] = [
  { type: 'human-boy', emoji: '👦', label: 'Мальчик' },
  { type: 'human-girl', emoji: '👧', label: 'Девочка' },
  { type: 'cat', emoji: '🐱', label: 'Котик' },
  { type: 'dragon', emoji: '🐉', label: 'Дракончик' },
  { type: 'fox', emoji: '🦊', label: 'Лисичка' },
  { type: 'robot', emoji: '🤖', label: 'Робот' },
];

const colorOptions = ['#f59e0b', '#3b82f6', '#10b981', '#f43f5e', '#8b5cf6', '#ec4899'];
const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

export function OnboardingPage() {
  const navigate = useNavigate();
  const { dispatch: gameDispatch } = useGame();
  const { dispatch: avatarDispatch } = useAvatar();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [avatarType, setAvatarType] = useState<AvatarType>('cat');
  const [avatarName, setAvatarName] = useState('');
  const [bodyColor, setBodyColor] = useState('#f59e0b');
  const [grade, setGrade] = useState(3);

  const finish = () => {
    gameDispatch({ type: 'SET_PLAYER', name, grade });
    gameDispatch({ type: 'COMPLETE_ONBOARDING' });
    avatarDispatch({
      type: 'CREATE_AVATAR',
      payload: {
        id: generateId(),
        name: avatarName || 'Мой питомец',
        type: avatarType,
        appearance: { bodyColor, eyeColor: '#3b82f6' },
        equipped: { head: null, body: null, legs: null, accessory: null, pet: null },
        skills: { reading: 5, vocabulary: 5, comprehension: 5, speed: 5, creativity: 5 },
        tamagotchi: { hunger: 80, happiness: 80, energy: 80, cleanliness: 80 },
        inventory: [],
      },
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-100 via-surface to-secondary-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-scale-in">
        {step === 0 && (
          <div className="text-center space-y-6">
            <div className="text-6xl animate-bounce-slow">📚</div>
            <h1 className="font-display text-3xl font-bold text-gradient">ЧитайКа</h1>
            <p className="text-gray-600 text-lg">Читай книги, отвечай на вопросы, ухаживай за питомцем и собирай награды!</p>
            <button onClick={() => setStep(1)} className="btn-primary w-full text-lg">
              Начать приключение!
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-center">Как тебя зовут?</h2>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Введи своё имя"
              className="w-full px-4 py-3 rounded-2xl border-2 border-primary-200 focus:border-primary-500 outline-none text-lg font-body text-center"
              maxLength={20}
            />
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">В каком ты классе?</label>
              <div className="flex flex-wrap gap-2 justify-center">
                {grades.map(g => (
                  <button
                    key={g}
                    onClick={() => setGrade(g)}
                    className={cn(
                      'w-10 h-10 rounded-xl font-bold transition-all',
                      grade === g
                        ? 'bg-primary-500 text-white scale-110 shadow-lg'
                        : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
                    )}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => name.trim() && setStep(2)}
              disabled={!name.trim()}
              className="btn-primary w-full disabled:opacity-50"
            >
              Далее
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-center">Выбери питомца!</h2>
            <div className="grid grid-cols-3 gap-3">
              {avatarOptions.map(opt => (
                <button
                  key={opt.type}
                  onClick={() => setAvatarType(opt.type)}
                  className={cn(
                    'flex flex-col items-center p-4 rounded-2xl transition-all',
                    avatarType === opt.type
                      ? 'bg-primary-100 ring-2 ring-primary-500 scale-105 shadow-lg'
                      : 'bg-gray-50 hover:bg-gray-100'
                  )}
                >
                  <span className="text-4xl mb-1">{opt.emoji}</span>
                  <span className="text-xs font-bold text-gray-600">{opt.label}</span>
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Цвет</label>
              <div className="flex gap-2 justify-center">
                {colorOptions.map(color => (
                  <button
                    key={color}
                    onClick={() => setBodyColor(color)}
                    className={cn(
                      'w-10 h-10 rounded-full transition-all',
                      bodyColor === color ? 'ring-4 ring-primary-400 scale-110' : 'hover:scale-105'
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <button onClick={() => setStep(3)} className="btn-primary w-full">
              Далее
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 text-center">
            <div className="text-7xl animate-float">
              {avatarOptions.find(a => a.type === avatarType)?.emoji}
            </div>
            <h2 className="font-display text-2xl font-bold">Как назовём питомца?</h2>
            <input
              type="text"
              value={avatarName}
              onChange={e => setAvatarName(e.target.value)}
              placeholder="Имя питомца"
              className="w-full px-4 py-3 rounded-2xl border-2 border-primary-200 focus:border-primary-500 outline-none text-lg font-body text-center"
              maxLength={15}
            />
            <button onClick={finish} className="btn-secondary w-full text-lg">
              Поехали! 🚀
            </button>
          </div>
        )}

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={cn(
                'w-2 h-2 rounded-full transition-all',
                step === i ? 'bg-primary-500 w-6' : 'bg-gray-300'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
