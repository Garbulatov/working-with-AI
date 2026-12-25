// Список адресов API: какой запрос какая функция обрабатывает.
import * as quiz from '../controllers/quiz.controller.js';

export default async function quizRoutes(app) {
  app.post('/trends', quiz.getTrends);
  app.get('/source', quiz.getSource);
  app.get('/quizzes', quiz.getQuizzes);
  app.post('/quizzes', quiz.createQuizzes);
  app.put('/quizzes/:id', quiz.updateQuiz);
  app.post('/results', quiz.saveResult);
}
