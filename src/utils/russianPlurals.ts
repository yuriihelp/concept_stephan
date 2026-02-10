export function pluralize(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const lastTwo = abs % 100;
  const lastOne = abs % 10;
  if (lastTwo >= 11 && lastTwo <= 19) return `${n} ${many}`;
  if (lastOne === 1) return `${n} ${one}`;
  if (lastOne >= 2 && lastOne <= 4) return `${n} ${few}`;
  return `${n} ${many}`;
}

export const coins = (n: number) => pluralize(n, 'монета', 'монеты', 'монет');
export const points = (n: number) => pluralize(n, 'очко', 'очка', 'очков');
export const booksCount = (n: number) => pluralize(n, 'книга', 'книги', 'книг');
export const questionsCount = (n: number) => pluralize(n, 'вопрос', 'вопроса', 'вопросов');
