// Находит квиз по номеру из адреса страницы.
import { useParams } from 'react-router-dom';
import { getQuizzes } from '../api/quiz.js';
import { useAsync } from './useAsync.js';

export function useQuiz() {
  const { id } = useParams();
  return useAsync(async () => {
    const quiz = (await getQuizzes()).find((item) => item.id === id);
    if (!quiz) throw new Error('Опросник не найден');
    return quiz;
  }, id);
}
