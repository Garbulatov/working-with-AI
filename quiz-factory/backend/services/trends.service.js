// Поиск свежих трендов: новостная RSS-лента Bing + отбор через ИИ.
import { pickTrends } from './ai.service.js';
import { material } from './sources.service.js';

const HALF_HOUR = 30 * 60 * 1000;
const TWO_WEEKS = 14 * 864e5;
const cache = new Map();
const found = new Map();

const decode = (value = '') => value
  .replace(/<!\[CDATA\[|\]\]>/g, '')
  .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) => String.fromCodePoint(parseInt(code, hex ? 16 : 10)))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  .replace(/<[^>]+>/g, '');
const tag = (xml, name) => decode(xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1]);

async function searchNews(query) {
  const url = 'https://www.bing.com/news/search?' + new URLSearchParams({ q: query, format: 'rss', setlang: 'ru', cc: 'RU' });
  const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
  const xml = await response.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]) => ({
      title: tag(item, 'title'),
      text: tag(item, 'description'),
      link: tag(item, 'link'),
      time: Date.parse(tag(item, 'pubDate')),
    }))
    .filter((item) => Date.now() - item.time < TWO_WEEKS)
    .map((item) => ({ ...item, date: new Date(item.time).toISOString().slice(0, 10) }));
}

export async function findTrends(profile) {
  const key = JSON.stringify(profile);
  const saved = cache.get(key);
  if (saved && Date.now() - saved.time < HALF_HOUR) return saved.trends;

  const queries = [
    ...profile.platforms.split(', ').map((name) => `${name} тренд`),
    ...profile.interests.split(', ').map((name) => `${name} новинки`),
  ];
  const results = await Promise.allSettled(queries.slice(0, 6).map(searchNews));
  const news = results.flatMap((r) => (r.status === 'fulfilled' ? r.value.slice(0, 6) : []));
  if (!news.length) throw new Error('Свежие новости не найдены. Проверьте интернет');

  const trends = (await pickTrends(profile, news)).map((trend) => ({
    ...trend,
    sources: trend.news.map((i) => news[i]).filter(Boolean),
  })).filter((trend) => trend.sources.length);

  trends.forEach((trend) => found.set(trend.title, trend));
  cache.set(key, { time: Date.now(), trends });
  return trends;
}

// Материал темы: новости и, если нашлась, статья Википедии с картинками.
export async function trendMaterial(title) {
  const trend = found.get(title);
  if (!trend) return material(title);
  const article = await material(trend.wiki).catch(() => null);
  const news = trend.sources.map((s) => `${s.title}. ${s.text}`).join('\n');
  return {
    title,
    url: trend.sources[0].link,
    text: `${news}\n${article?.text.slice(0, 4000) ?? ''}`,
    images: article?.images ?? [],
  };
}
