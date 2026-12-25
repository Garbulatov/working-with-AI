// Список квизов. Пройденные обведены зелёным.
import { Link } from 'react-router-dom';
import { getQuizzes } from '../../api/quiz.js';
import { useAsync } from '../../hooks/useAsync.js';
import Status from '../../components/Status.jsx';

export default function Quizzes() {
  const { data, ...status } = useAsync(getQuizzes);
  if (!data) return <Status {...status} />;

  return (
    <>
      <h1>Твои квизы 🎯</h1>
      {!data.length && <p className="card">Пока пусто. Выберите тему и создайте опросники.</p>}
      <div className="grid">
      {data.map((quiz) => (
        <div key={quiz.id} className={quiz.passed ? 'card passed' : 'card'}>
          <span className="emoji">{quiz.type === 'picture' ? '🖼️' : '🧠'}</span>
          <h2>{quiz.title}</h2>
          <p>{quiz.topic} ({quiz.status})</p>
          {quiz.passed && (
            <p className="good">✅ Пройден: {quiz.passed.correct} из {quiz.passed.total}, очки: {quiz.passed.score}</p>
          )}
          <Link className="button" to={`/quizzes/${quiz.id}/play`}>{quiz.passed ? '↻ Ещё раз' : '▶ Играть'}</Link>
          <Link to={`/quizzes/${quiz.id}/edit`}>Изменить</Link>
        </div>
      ))}
      </div>
    </>
  );
}
