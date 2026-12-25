// Картинка вопроса с автором и повтором при сбое.
import { useState } from 'react';

export default function Picture({ image }) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  if (!image) return null;

  const retry = () => { setFailed(false); setAttempt(attempt + 1); };

  return (
    <figure>
      {failed
        ? <button onClick={retry}>Картинка не загрузилась. Повторить</button>
        : <img key={attempt} src={image.url} alt="Картинка к вопросу" onError={() => setFailed(true)} />}
      <figcaption><a href={image.page} target="_blank" rel="noreferrer">Источник</a>: {image.credit}</figcaption>
    </figure>
  );
}
