// Запуск сервера.
import 'dotenv/config';
import Fastify from 'fastify';
import quizRoutes from './routes/quiz.route.js';

const app = Fastify();
// Принимаем только JSON.
app.removeContentTypeParser('text/plain');
app.register(quizRoutes, { prefix: '/api' });
app.setErrorHandler((error, request, reply) => reply.code(error.statusCode ?? 500).send({ error: error.message }));

await app.listen({ port: Number(process.env.PORT) || 3000, host: '127.0.0.1' });
console.log('API запущен');
