// Вопросы агента. Можно менять и добавлять варианты.
export const questions = [
  { key: 'age', text: 'Привет! Сколько тебе лет?', options: ['до 14', '14–17', '18–24', '25+'] },
  { key: 'interests', text: 'Чем увлекаешься?', multiple: true, options: ['игры', 'музыка', 'кино и сериалы', 'спорт', 'мемы', 'технологии', 'мода', 'аниме'] },
  { key: 'platforms', text: 'Где зависаешь?', multiple: true, options: ['TikTok', 'YouTube', 'Telegram', 'Instagram'] },
];
