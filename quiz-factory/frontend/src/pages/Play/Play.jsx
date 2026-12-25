// Экран прохождения квиза.
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../../hooks/useQuiz.js';
import Status from '../../components/Status.jsx';
import Picture from '../../components/Picture.jsx';
import { useGame } from './useGame.js';

function Game({ quiz }) {
  const navigate = useNavigate();
  // После сохранения результата возвращаемся к списку квизов.
  const game = useGame(quiz, () => navigate('/quizzes'));
  const { question, chosen, used, answer, next, save, saveError } = game;
  const answered = chosen !== null;

  if (!question) {
    return (
      <div className="card">
        <p className={saveError ? 'bad' : ''}>{saveError || 'Сохраняем результат…'}</p>
        {saveError && <button onClick={save}>Повторить</button>}
      </div>
    );
  }

  const number = answered ? used.length : used.length + 1;

  return (
    <div className="card">
      <p><b>{quiz.topic}</b></p>
      <progress value={used.length} max={quiz.questions.length} />
      <p>Вопрос {number} из {quiz.questions.length}. Сложность: {'⭐'.repeat(question.difficulty)}</p>
      <h2>{question.text}</h2>
      <Picture key={question.text} image={question.image} />
      {!answered && <p>Нажми на один ответ 👇</p>}
      {question.options.map((option, index) => {
        // После ответа красим правильный зелёным, ошибочный красным.
        const mark = !answered ? '' : index === question.answer ? 'right' : index === chosen ? 'wrong' : '';
        return (
          <button key={index} className={`option ${mark}`} disabled={answered} onClick={() => answer(index)}>{option}</button>
        );
      })}
      {answered && (
        <>
          <p>{chosen === question.answer ? '✅ Верно! Дальше будет сложнее.' : '❌ Мимо. Дальше будет проще.'}</p>
          <button onClick={next}>{number === quiz.questions.length ? 'Завершить' : 'Дальше'}</button>
          <details>
            <summary>Почему так</summary>
            <blockquote>{question.quote}</blockquote>
            <a href={quiz.source} target="_blank" rel="noreferrer">Источник</a>
          </details>
        </>
      )}
    </div>
  );
}

export default function Play() {
  const { data, ...status } = useQuiz();
  return data ? <Game key={data.id} quiz={data} /> : <Status {...status} />;
}
