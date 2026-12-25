// Форма правки одного вопроса.
import Picture from '../../components/Picture.jsx';

export default function QuestionForm({ question, onChange }) {
  const changeOption = (index, value) =>
    onChange({ ...question, options: question.options.map((item, i) => (i === index ? value : item)) });

  return (
    <div className="card">
      <textarea aria-label="Вопрос" value={question.text} onChange={(e) => onChange({ ...question, text: e.target.value })} />
      {question.options.map((option, index) => (
        <label key={index} className="row">
          <input type="radio" checked={question.answer === index} onChange={() => onChange({ ...question, answer: index })} />
          <input value={option} onChange={(e) => changeOption(index, e.target.value)} />
        </label>
      ))}
      <blockquote>{question.quote}</blockquote>
      <Picture image={question.image} />
    </div>
  );
}
