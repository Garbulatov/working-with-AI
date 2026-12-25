// Правила игры: очки, сложность, порядок вопросов.
import { useState } from 'react';
import { saveResult } from '../../api/quiz.js';

const closest = (questions, level) =>
  [...questions].sort((a, b) => Math.abs(a.difficulty - level) - Math.abs(b.difficulty - level))[0];

// Верный ответ повышает уровень игрока, ошибка понижает.
export function useGame(quiz, onFinish) {
  const [level, setLevel] = useState(2);
  const [question, setQuestion] = useState(() => closest(quiz.questions, 2));
  const [used, setUsed] = useState([]);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [saveError, setSaveError] = useState('');

  const answer = (index) => {
    const correct = index === question.answer;
    // Картинки: 2 балла и бонус за серию. Выбор ответа: баллы по сложности.
    const points = quiz.type === 'picture' ? 2 + (streak > 0 ? 1 : 0) : question.difficulty;
    if (correct) setScore(score + points);
    setStreak(correct ? streak + 1 : 0);
    setLevel(Math.min(3, Math.max(1, level + (correct ? 1 : -1))));
    setUsed([...used, { question, chosen: index, correct }]);
    setChosen(index);
  };

  const save = () => {
    setSaveError('');
    saveResult({ quizId: quiz.id, score, level, answers: used })
      .then(onFinish)
      .catch((error) => setSaveError(error.message));
  };

  const next = () => {
    const done = used.map((item) => item.question);
    const following = closest(quiz.questions.filter((item) => !done.includes(item)), level);
    setQuestion(following);
    setChosen(null);
    if (!following) save();
  };

  return { level, question, chosen, score, used, answer, next, save, saveError };
}
