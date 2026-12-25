// Первый экран: агент задаёт три вопроса.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { questions } from './questions.js';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({});
  const [picked, setPicked] = useState([]);
  const question = questions[step];

  const submit = (values) => {
    const next = { ...profile, [question.key]: values.join(', ') };
    setProfile(next);
    setPicked([]);
    if (step < questions.length - 1) return setStep(step + 1);
    localStorage.setItem('profile', JSON.stringify(next));
    navigate('/trends');
  };

  const toggle = (option) => {
    if (!question.multiple) return submit([option]);
    setPicked(picked.includes(option) ? picked.filter((item) => item !== option) : [...picked, option]);
  };

  return (
    <section className="hero">
      {step === 0 && (
        <>
          <h1>Шаришь в трендах? Проверим!</h1>
          <ol className="steps">
            <li><b>💬 Ответь</b>на 3 вопроса</li>
            <li><b>🔥 Выбери</b>свежий тренд</li>
            <li><b>🎮 Играй</b>и зови друзей</li>
          </ol>
        </>
      )}
      <progress value={step} max={questions.length} />
      {questions.slice(0, step).map((item) => (
        <p key={item.key}>{item.text} <span className="bubble">{profile[item.key]}</span></p>
      ))}
      <h2>🤖 {question.text}</h2>
      {question.options.map((option) => (
        <button key={option} className={picked.includes(option) ? '' : 'chip'} aria-pressed={picked.includes(option)} onClick={() => toggle(option)}>
          {option}
        </button>
      ))}
      {question.multiple && <p><button disabled={!picked.length} onClick={() => submit(picked)}>Дальше</button></p>}
    </section>
  );
}
