// Редактор квиза.
import { useState } from 'react';
import { updateQuiz } from '../../api/quiz.js';
import { useQuiz } from '../../hooks/useQuiz.js';
import Status from '../../components/Status.jsx';
import QuestionForm from './QuestionForm.jsx';

function Form({ initial }) {
  const [quiz, setQuiz] = useState(initial);
  const [message, setMessage] = useState('');

  const change = (index, question) =>
    setQuiz({ ...quiz, questions: quiz.questions.map((item, i) => (i === index ? question : item)) });

  const save = async (status) => {
    try {
      setQuiz(await updateQuiz({ ...quiz, status }));
      setMessage(`Сохранено. Статус: ${status}`);
    } catch (error) {
      setMessage(`Не сохранено: ${error.message}`);
    }
  };

  return (
    <>
      <h1>{quiz.title}</h1>
      {quiz.questions.map((question, index) => (
        <QuestionForm key={index} question={question} onChange={(value) => change(index, value)} />
      ))}
      <p role="status">{message}</p>
      <button onClick={() => save('отредактирован')}>Сохранить правки</button>
      <button onClick={() => save('готов к публикации')}>Готов к публикации</button>
    </>
  );
}

export default function Editor() {
  const { data, ...status } = useQuiz();
  return data ? <Form key={data.id} initial={data} /> : <Status {...status} />;
}
