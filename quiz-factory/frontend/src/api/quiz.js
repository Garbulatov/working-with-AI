// Все запросы сайта к серверу.
async function http(url, method = 'GET', body) {
  const response = await fetch(`/api${url}`, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({ error: 'Сервер не отвечает' }));
  if (!response.ok) throw new Error(data.error);
  return data;
}

export const getTrends = (profile) => http('/trends', 'POST', profile);
export const getSource = (title) => http(`/source?title=${encodeURIComponent(title)}`);
export const getQuizzes = () => http('/quizzes');
export const createQuizzes = (title) => http('/quizzes', 'POST', { title });
export const updateQuiz = (quiz) => http(`/quizzes/${quiz.id}`, 'PUT', quiz);
export const saveResult = (result) => http('/results', 'POST', result);
