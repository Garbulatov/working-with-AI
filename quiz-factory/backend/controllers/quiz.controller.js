import { randomUUID } from 'node:crypto';
import { db, save } from '../services/db.service.js';
import { generate } from '../services/ai.service.js';
import { findTrends, trendMaterial } from '../services/trends.service.js';

// Добавляет к ошибке название этапа.
async function stage(name, task) {
  try {
    return await task();
  } catch (error) {
    throw new Error(`Этап «${name}» не завершён: ${error.message}`);
  }
}

export const getTrends = ({ body }) => stage('поиск трендов', () => findTrends(body));
export const getSource = (request) => stage('загрузка материалов', () => trendMaterial(request.query.title));
export const getQuizzes = () => db.quizzes;

export async function createQuizzes({ body }) {
  // Готовые опросники отдаём сразу, без повторной генерации.
  const ready = db.quizzes.filter((quiz) => quiz.topic === body.title);
  if (ready.length) return ready;

  const source = await stage('загрузка материалов', () => trendMaterial(body.title));
  const quizzes = await stage('генерация', () => generate(source));
  const created = quizzes.map((quiz) => ({
    ...quiz, id: randomUUID(), topic: body.title, source: source.url, status: 'создан',
  }));
  db.quizzes.unshift(...created);
  save();
  return created;
}

export async function updateQuiz({ params, body }) {
  const index = db.quizzes.findIndex((quiz) => quiz.id === params.id);
  if (index === -1) throw new Error('Опросник не найден');
  db.quizzes[index] = body;
  save();
  return body;
}

export async function saveResult({ body }) {
  db.results.push({ ...body, createdAt: new Date().toISOString() });
  save();
  return { ok: true };
}
