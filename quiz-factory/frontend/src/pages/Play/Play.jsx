import { useState } from 'react';
import { useQuiz } from '../../hooks/useQuiz.js';
import Status from '../../components/Status.jsx';
import Picture from '../../components/Picture.jsx';
import { useGame } from './useGame.js';

function Game({ quiz }) {
  const { level, question, chosen, score, used, answer, next, save, saveError } = useGame(quiz);
  const answered = chosen !== null;
  const [copied, setCopied] = useState(false);
  const correct = used.filter((item) => item.correct).length;
  const streak = used.length - 1 - used.findLastIndex((item) => !item.correct);
  const rank = correct === used.length ? 'Легенда ленты 👑' : correct > used.length / 2 ? 'Шаришь 😎' : 'Пора листать ленту 👀';
  const share = () => navigator.clipboard
    .writeText(`${quiz.title}: ${score} очков, ${rank}. Побьёшь?`)
    .then(() => setCopied(true));

  if (!question) {
    return (
      <div className="card">
        <h1>Счёт: {score}</h1>
        <h2>{rank}</h2>
        <p>Верно {correct} из {used.length}. Уровень: {level}.</p>
        <button onClick={share}>{copied ? 'Скопировано' : 'Бросить вызов другу'}</button>
        {saveError && <><p className="bad">{saveError}</p><button onClick={save}>Сохранить ещё раз</button></>}
      </div>
    );
  }

  return (
    <div className="card">
      <progress value={used.length} max={quiz.questions.length} />
      <p>{streak > 1 && `🔥 Серия ${streak}. `}Уровень игрока: {level}. Сложность вопроса: {question.difficulty} из 3.</p>
      <h2>{question.text}</h2>
      <Picture key={question.text} image={question.image} />
      {question.options.map((option, index) => (
        <button key={index} className="option" disabled={answered} onClick={() => answer(index)}>{option}</button>
      ))}
      {answered && (
        <>
          <p className={chosen === question.answer ? 'good' : 'bad'}>
            {chosen === question.answer ? 'Верно!' : `Ответ: ${question.options[question.answer]}`}
          </p>
          <blockquote>{question.quote} <a href={quiz.source} target="_blank" rel="noreferrer">Статья</a></blockquote>
          <button onClick={next}>Дальше</button>
        </>
      )}
    </div>
  );
}

export default function Play() {
  const { data, ...status } = useQuiz();
  return data ? <Game key={data.id} quiz={data} /> : <Status {...status} />;
}
