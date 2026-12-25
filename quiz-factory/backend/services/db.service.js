// Хранение данных в файле data.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../data.json', import.meta.url);

export const db = existsSync(file) ? JSON.parse(readFileSync(file)) : { quizzes: [], results: [] };
export const save = () => writeFileSync(file, JSON.stringify(db, null, 2));
