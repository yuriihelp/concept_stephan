import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useAvatar } from '../context/AvatarContext';
import { miniGames, wordScrambleWords, memoryPairs, sentenceData, speedReadTexts } from '../data/miniGames';
import { CoinDisplay } from '../components/ui/CoinDisplay';
import { cn, shuffleArray } from '../utils/helpers';
import { MiniGameType } from '../types';

type GamePhase = 'list' | 'playing' | 'result';

export function GamesPage() {
  const { state: game, dispatch: gameDispatch } = useGame();
  const { dispatch: avatarDispatch } = useAvatar();
  const [phase, setPhase] = useState<GamePhase>('list');
  const [activeGame, setActiveGame] = useState<MiniGameType | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);

  const startGame = (type: MiniGameType) => {
    setActiveGame(type);
    setPhase('playing');
    setGameScore(0);
  };

  const finishGame = (score: number, max: number) => {
    const miniGame = miniGames.find(g => g.type === activeGame);
    if (!miniGame) return;
    const ratio = score / max;
    const coinsEarned = Math.round(miniGame.rewardCoins * ratio);
    const xpEarned = Math.round(miniGame.rewardXP * ratio);

    gameDispatch({ type: 'ADD_COINS', amount: coinsEarned });
    gameDispatch({ type: 'ADD_XP', amount: xpEarned });
    gameDispatch({ type: 'UPDATE_DAILY_TASK', taskId: 'play-game', progress: 1 });
    avatarDispatch({ type: 'LEVEL_SKILL', skill: 'vocabulary', amount: 3 });
    avatarDispatch({ type: 'LEVEL_SKILL', skill: 'speed', amount: 2 });

    setGameScore(coinsEarned);
    setMaxScore(xpEarned);
    setPhase('result');
  };

  if (phase === 'result') {
    return (
      <div className="page-container text-center space-y-6">
        <span className="text-7xl block animate-bounce-slow">🎉</span>
        <h1 className="font-display text-2xl font-bold">Отлично!</h1>
        <div className="grid grid-cols-2 gap-3">
          <div className="card bg-secondary-50">
            <p className="text-2xl font-bold text-secondary-600">+{gameScore}</p>
            <p className="text-xs text-gray-500">монет 🪙</p>
          </div>
          <div className="card bg-primary-50">
            <p className="text-2xl font-bold text-primary-600">+{maxScore}</p>
            <p className="text-xs text-gray-500">опыта ⭐</p>
          </div>
        </div>
        <button onClick={() => setPhase('list')} className="btn-primary w-full">
          Ещё игры 🎮
        </button>
      </div>
    );
  }

  if (phase === 'playing' && activeGame) {
    return (
      <div className="page-container">
        <button onClick={() => setPhase('list')} className="text-sm text-primary-500 font-bold mb-4">
          ← К играм
        </button>
        {activeGame === 'word-scramble' && <WordScrambleGame onFinish={finishGame} />}
        {activeGame === 'memory-cards' && <MemoryCardsGame onFinish={finishGame} />}
        {activeGame === 'sentence-builder' && <SentenceBuilderGame onFinish={finishGame} />}
        {activeGame === 'speed-reader' && <SpeedReaderGame onFinish={finishGame} />}
      </div>
    );
  }

  return (
    <div className="page-container space-y-4">
      <h1 className="font-display text-2xl font-bold text-gray-800">Мини-игры 🎮</h1>
      <div className="space-y-3">
        {miniGames.map(g => (
          <button
            key={g.id}
            onClick={() => startGame(g.type)}
            className="card-hover w-full text-left flex items-center gap-4"
          >
            <span className="text-4xl w-14 h-14 flex items-center justify-center bg-primary-50 rounded-2xl">
              {g.emoji}
            </span>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{g.name}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{g.description}</p>
              <div className="flex gap-3 mt-1">
                <span className="text-xs text-secondary-600 font-bold">+{g.rewardCoins} 🪙</span>
                <span className="text-xs text-primary-600 font-bold">+{g.rewardXP} XP</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ========================= WORD SCRAMBLE =========================

function WordScrambleGame({ onFinish }: { onFinish: (score: number, max: number) => void }) {
  const words = shuffleArray(wordScrambleWords).slice(0, 5);
  const [round, setRound] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const current = words[round];
  const scrambled = shuffleArray(current.word.split('')).join('');

  const check = () => {
    if (input.toUpperCase().trim() === current.word) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => {
      setFeedback(null);
      setInput('');
      if (round + 1 < words.length) {
        setRound(r => r + 1);
      } else {
        onFinish(score + (input.toUpperCase().trim() === current.word ? 1 : 0), words.length);
      }
    }, 1000);
  };

  return (
    <div className="space-y-6 text-center">
      <h2 className="font-display text-xl font-bold">Собери слово</h2>
      <p className="text-sm text-gray-500">Раунд {round + 1} из {words.length}</p>

      <div className="flex justify-center gap-2 flex-wrap">
        {scrambled.split('').map((letter, i) => (
          <span key={i} className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center font-bold text-xl text-primary-700">
            {letter}
          </span>
        ))}
      </div>

      <p className="text-xs text-gray-400">Подсказка: {current.hint}</p>

      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && check()}
        placeholder="Введи слово..."
        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-primary-400 outline-none text-center text-lg font-bold uppercase"
        autoFocus
      />

      {feedback === 'correct' && <p className="text-accent-green font-bold text-xl animate-scale-in">Правильно! ✓</p>}
      {feedback === 'wrong' && <p className="text-accent-rose font-bold text-xl animate-shake">Неверно! Ответ: {current.word}</p>}

      {!feedback && (
        <button onClick={check} disabled={!input.trim()} className="btn-primary w-full disabled:opacity-50">
          Проверить
        </button>
      )}
    </div>
  );
}

// ========================= MEMORY CARDS =========================

function MemoryCardsGame({ onFinish }: { onFinish: (score: number, max: number) => void }) {
  const pairs = shuffleArray(memoryPairs).slice(0, 4);
  const cards = shuffleArray([
    ...pairs.map(p => ({ id: p.id + '-a', pairId: p.id, text: p.text, emoji: p.emoji })),
    ...pairs.map(p => ({ id: p.id + '-b', pairId: p.id, text: p.pair, emoji: '❓' })),
  ]);

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const handleFlip = (cardId: string) => {
    if (flipped.length === 2 || flipped.includes(cardId) || matched.includes(cardId)) return;

    const newFlipped = [...flipped, cardId];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = newFlipped.map(id => cards.find(c => c.id === id)!);
      if (a.pairId === b.pairId) {
        setMatched(prev => [...prev, a.id, b.id]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) {
          setTimeout(() => onFinish(Math.max(1, pairs.length - Math.floor(moves / 3)), pairs.length), 500);
        }
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-bold text-center">Найди пару</h2>
      <p className="text-sm text-gray-500 text-center">Ходов: {moves}</p>
      <div className="grid grid-cols-4 gap-2">
        {cards.map(card => {
          const isFlipped = flipped.includes(card.id) || matched.includes(card.id);
          const isMatched = matched.includes(card.id);
          return (
            <button
              key={card.id}
              onClick={() => handleFlip(card.id)}
              className={cn(
                'h-20 rounded-xl font-bold text-xs transition-all flex items-center justify-center',
                isMatched && 'bg-accent-green/20 border-2 border-accent-green',
                isFlipped && !isMatched && 'bg-primary-100 border-2 border-primary-400',
                !isFlipped && 'bg-primary-500 text-white hover:bg-primary-600 active:scale-95'
              )}
            >
              {isFlipped ? (
                <span className="text-center leading-tight p-1">{card.text}</span>
              ) : (
                <span className="text-2xl">?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ========================= SENTENCE BUILDER =========================

function SentenceBuilderGame({ onFinish }: { onFinish: (score: number, max: number) => void }) {
  const sentences = shuffleArray(sentenceData).slice(0, 3);
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [available, setAvailable] = useState<string[]>(shuffleArray(sentences[0].words));
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const current = sentences[round];

  const addWord = (word: string, idx: number) => {
    setSelected([...selected, word]);
    setAvailable(available.filter((_, i) => i !== idx));
  };

  const removeWord = (idx: number) => {
    const word = selected[idx];
    setAvailable([...available, word]);
    setSelected(selected.filter((_, i) => i !== idx));
  };

  const check = () => {
    const answer = selected.join(' ');
    if (answer === current.sentence) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setTimeout(() => {
      setFeedback(null);
      if (round + 1 < sentences.length) {
        setRound(r => r + 1);
        setSelected([]);
        setAvailable(shuffleArray(sentences[round + 1].words));
      } else {
        onFinish(score + (selected.join(' ') === current.sentence ? 1 : 0), sentences.length);
      }
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-xl font-bold text-center">Собери предложение</h2>
      <p className="text-sm text-gray-500 text-center">{round + 1} из {sentences.length}</p>

      {/* Built sentence */}
      <div className="min-h-[60px] p-3 rounded-2xl border-2 border-dashed border-primary-300 bg-primary-50 flex flex-wrap gap-2">
        {selected.length === 0 && <span className="text-gray-400 text-sm">Нажимай на слова ниже...</span>}
        {selected.map((word, i) => (
          <button key={i} onClick={() => removeWord(i)} className="px-3 py-1.5 bg-primary-500 text-white rounded-xl text-sm font-bold active:scale-95">
            {word}
          </button>
        ))}
      </div>

      {/* Available words */}
      <div className="flex flex-wrap gap-2 justify-center">
        {available.map((word, i) => (
          <button key={i} onClick={() => addWord(word, i)} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-200 active:scale-95">
            {word}
          </button>
        ))}
      </div>

      {feedback === 'correct' && <p className="text-center text-accent-green font-bold text-xl animate-scale-in">Правильно! ✓</p>}
      {feedback === 'wrong' && <p className="text-center text-accent-rose font-bold animate-shake">Правильный ответ: {current.sentence}</p>}

      {!feedback && available.length === 0 && (
        <button onClick={check} className="btn-primary w-full">Проверить</button>
      )}
    </div>
  );
}

// ========================= SPEED READER =========================

function SpeedReaderGame({ onFinish }: { onFinish: (score: number, max: number) => void }) {
  const texts = shuffleArray(speedReadTexts).slice(0, 3);
  const [round, setRound] = useState(0);
  const [showText, setShowText] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);

  const current = texts[round];

  // Timer for reading
  useState(() => {
    if (!showText) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          setShowText(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  });

  const handleAnswer = (idx: number) => {
    setSelected(idx);
    const correct = idx === current.correctIndex;
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      if (round + 1 < texts.length) {
        setRound(r => r + 1);
        setShowText(true);
        setTimeLeft(10);
        setSelected(null);
      } else {
        onFinish(score + (correct ? 1 : 0), texts.length);
      }
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-xl font-bold text-center">Скорочтение</h2>
      <p className="text-sm text-gray-500 text-center">{round + 1} из {texts.length}</p>

      {showText ? (
        <>
          <div className="card bg-yellow-50">
            <p className="text-sm text-gray-700 leading-relaxed">{current.text}</p>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold text-primary-600">{timeLeft}</span>
            <p className="text-xs text-gray-500">Запомни текст!</p>
          </div>
          <button onClick={() => setShowText(false)} className="btn-primary w-full">
            Я запомнил! Ответить на вопрос
          </button>
        </>
      ) : (
        <>
          <div className="card">
            <h3 className="font-bold text-gray-800">{current.question}</h3>
          </div>
          <div className="space-y-2">
            {current.options.map((opt, idx) => {
              const revealed = selected !== null;
              const isCorrect = idx === current.correctIndex;
              return (
                <button
                  key={idx}
                  onClick={() => !revealed && handleAnswer(idx)}
                  disabled={revealed}
                  className={cn(
                    'w-full p-3 rounded-xl font-semibold text-sm text-left transition-all',
                    !revealed && 'bg-white border-2 border-gray-200 hover:border-primary-400',
                    revealed && isCorrect && 'bg-accent-green/20 border-2 border-accent-green',
                    revealed && idx === selected && !isCorrect && 'bg-accent-rose/20 border-2 border-accent-rose',
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
