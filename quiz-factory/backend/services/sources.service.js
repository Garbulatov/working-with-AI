// Темы и материалы из Википедии и Викисклада.
const headers = { 'User-Agent': 'QuizFactory/1.0 (educational project)' };

async function getJson(url) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Источник ответил ${res.status}`);
  return res.json();
}

const wiki = (params) =>
  getJson('https://ru.wikipedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params }));

export async function topics() {
  const day = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
  const url = `https://wikimedia.org/api/rest_v1/metrics/pageviews/top/ru.wikipedia/all-access/${day.replaceAll('-', '/')}`;
  const data = await getJson(url);
  return data.items[0].articles
    .filter((a) => !a.article.includes(':') && a.article !== 'Заглавная_страница')
    .slice(0, 20)
    .map((a) => ({ title: a.article.replaceAll('_', ' '), views: a.views, day, metricUrl: url }));
}

export async function material(title) {
  const page = (await wiki({ titles: title, prop: 'extracts|info', explaintext: '1', inprop: 'url', redirects: '1' })).query.pages[0];
  if (!page.extract) throw new Error('Статья не найдена');
  const files = await wiki({ titles: title, redirects: '1', generator: 'images', gimlimit: '30', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '640' });
  const images = (files.query?.pages ?? [])
    .filter((p) => /\.(jpe?g)$/i.test(p.title) && p.imageinfo)
    .slice(0, 8)
    .map((p) => {
      const info = p.imageinfo[0], meta = info.extmetadata ?? {};
      const plain = (v) => String(v?.value ?? '').replace(/<[^>]+>/g, '').trim();
      return {
        url: info.thumburl, page: info.descriptionurl,
        caption: `${p.title.replace(/^[^:]+:/, '')}. ${plain(meta.ImageDescription)}`.slice(0, 250),
        credit: `${plain(meta.Artist) || 'автор не указан'}, ${plain(meta.LicenseShortName)}`,
      };
    });
  return { title: page.title, url: page.fullurl, text: page.extract.slice(0, 7000), images };
}
