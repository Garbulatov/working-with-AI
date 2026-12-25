// Экран темы: кнопка создания квизов и источники.
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createQuizzes, getSource } from '../../api/quiz.js';
import { useAsync } from '../../hooks/useAsync.js';
import Status from '../../components/Status.jsx';
import Picture from '../../components/Picture.jsx';

export default function Source() {
  const { title } = useParams();
  const navigate = useNavigate();
  const { data, ...status } = useAsync(() => getSource(title), title);
  const [generation, setGeneration] = useState({});
  if (!data) return <Status {...status} />;

  const generate = async () => {
    setGeneration({ busy: true });
    try {
      await createQuizzes(data.title);
      navigate('/quizzes');
    } catch (error) {
      setGeneration({ error: error.message });
    }
  };

  return (
    <section className="hero">
      <h1>{data.title}</h1>
      <p>ИИ сделает 5 квизов по этой теме. Это займёт около минуты.</p>
      {generation.error && <p className="error">{generation.error}</p>}
      <button className="big" onClick={generate} disabled={generation.busy}>
        {generation.busy ? '⏳ Придумываю вопросы…' : '⚡ Создать квизы'}
      </button>
      <details>
        <summary>Проверить источники</summary>
        <a href={data.url} target="_blank" rel="noreferrer">Открыть статью</a>
        <p>{data.text.slice(0, 1500)}</p>
        {data.images.slice(0, 3).map((image) => <Picture key={image.url} image={image} />)}
      </details>
    </section>
  );
}
