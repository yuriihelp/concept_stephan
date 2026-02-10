import { Achievement } from '../types';

export const achievementsList: Achievement[] = [
  { id: 'first-book', name: 'Первая книга', description: 'Прочитать первую книгу', emoji: '📖', condition: 'Прочитать 1 книгу', unlocked: false },
  { id: 'bookworm', name: 'Книжный червь', description: 'Прочитать 5 книг', emoji: '🐛', condition: 'Прочитать 5 книг', unlocked: false },
  { id: 'first-quiz', name: 'Знайка', description: 'Пройти первую викторину', emoji: '🎓', condition: 'Пройти 1 викторину', unlocked: false },
  { id: 'quiz-master', name: 'Мастер викторин', description: 'Пройти 10 викторин', emoji: '🏆', condition: 'Пройти 10 викторин', unlocked: false },
  { id: 'perfect-score', name: 'Отличник', description: 'Ответить на все вопросы правильно', emoji: '💯', condition: '100% правильных ответов', unlocked: false },
  { id: 'coin-collector', name: 'Копилка', description: 'Накопить 500 монет', emoji: '💰', condition: 'Накопить 500 монет', unlocked: false },
  { id: 'rich', name: 'Богач', description: 'Накопить 2000 монет', emoji: '🤑', condition: 'Накопить 2000 монет', unlocked: false },
  { id: 'fashionista', name: 'Модник', description: 'Купить 10 предметов', emoji: '🛍️', condition: 'Купить 10 предметов', unlocked: false },
  { id: 'pet-lover', name: 'Заботливый хозяин', description: 'Покормить питомца 20 раз', emoji: '❤️', condition: 'Покормить 20 раз', unlocked: false },
  { id: 'gamer', name: 'Игрок', description: 'Сыграть в 10 мини-игр', emoji: '🎮', condition: 'Сыграть 10 мини-игр', unlocked: false },
  { id: 'streak-3', name: 'Три дня подряд', description: 'Играть 3 дня подряд', emoji: '🔥', condition: '3 дня подряд', unlocked: false },
  { id: 'streak-7', name: 'Неделя чтения', description: 'Играть 7 дней подряд', emoji: '⚡', condition: '7 дней подряд', unlocked: false },
  { id: 'level-5', name: 'Уровень 5', description: 'Достичь 5-го уровня', emoji: '⭐', condition: 'Достичь уровня 5', unlocked: false },
  { id: 'level-10', name: 'Уровень 10', description: 'Достичь 10-го уровня', emoji: '🌟', condition: 'Достичь уровня 10', unlocked: false },
];
