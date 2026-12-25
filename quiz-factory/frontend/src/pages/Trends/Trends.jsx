// Экран с трендами под ответы игрока.
import { Link, Navigate } from 'react-router-dom';
import { getTrends } from '../../api/quiz.js';
import { useAsync } from '../../hooks/useAsync.js';
import Status from '../../components/Status.jsx';

function List({ profile }) {
  const { data, ...status } = useAsync(() => getTrends(profile), JSON.stringify(profile));
  if (!data) {
    return (
      <>
        {status.loading && <p>🔎 Агент ищет свежие тренды под тебя…</p>}
        <Status {...status} />
      </>
    );
  }

  return (
    <>
      <h1>Выбери тему 👇</h1>
      <div className="grid">
      {data.map((trend, index) => (
        <div key={trend.title} className="card">
          <span className="emoji">{['🔥', '🚀', '🎧', '🎮', '✨', '🍿'][index % 6]}</span>
          <h2>{trend.title}</h2>
          <p>{trend.why}</p>
          <Link className="button" to={`/source/${encodeURIComponent(trend.title)}`}>Сделать квиз</Link>
          <details>
          <summary>Откуда тема</summary>
          <ul>
            {trend.sources.map((source) => (
              <li key={source.link}><a href={source.link} target="_blank" rel="noreferrer">{source.title}</a> ({source.date})</li>
            ))}
          </ul>
          </details>
        </div>
      ))}
      </div>
    </>
  );
}

export default function Trends() {
  const profile = JSON.parse(localStorage.getItem('profile'));
  return profile ? <List profile={profile} /> : <Navigate to="/" />;
}
