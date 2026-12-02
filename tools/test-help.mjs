import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ARTICLES, CATEGORIES, GAMES, HELP_ORIGIN, helpUrl, publishedArticles, searchArticles, articlePath } from '../ayuda/content.mjs';
import { renderPage, resolvePage } from '../ayuda/render.mjs';
assert.equal(HELP_ORIGIN, 'https://tropiclabgames.com');
assert.equal(helpUrl('/ayuda/', 'fr'), '/ayuda/?lang=es');
assert.equal(publishedArticles().length, 1);
assert.equal(searchArticles('posicion privacidad', 'es').length, 1);
assert.equal(searchArticles('rank privacy', 'en').length, 1);
assert.equal(searchArticles('nothing-matches', 'en').length, 0);
assert.equal(searchArticles('', 'es', null, 'purchases').length, 0);
const draft = { ...ARTICLES[0], id: 'UnverifiedDraft', status: 'draft', slug: 'draft-test' };
ARTICLES.push(draft);
assert.equal(searchArticles('', 'es').length, 1);
assert.equal(publishedArticles().length, 1);
ARTICLES.pop();
const ids = new Set();
for (const article of ARTICLES) {
  assert(!ids.has(article.id)); ids.add(article.id);
  assert(GAMES.some(game => game.id === article.game));
  assert(CATEGORIES.some(category => category.id === article.category));
  for (const lang of ['es', 'en']) {
    const data = article.languages[lang];
    assert(data.title && data.description && data.seoTitle && data.symptoms.length && data.causes.length && data.steps.length);
    const html = renderPage(articlePath(article), lang);
    assert(html.includes('8.360'));
    assert(html.includes('aria-label='));
    assert(!html.includes('undefined'));
    assert(!html.includes('hma-ranking-unranked.webp'));
    assert(!html.includes('credentials'));
  }
}
for (const route of ['/ayuda/', ...GAMES.map(game => `/ayuda/${game.id}/`), ...publishedArticles().map(articlePath)]) {
  const generated = await readFile(new URL('..' + route + 'index.html', import.meta.url), 'utf8');
  assert(generated.includes('<link rel="canonical"'));
  assert(generated.includes('hreflang="en"'));
  assert(generated.includes('property="og:image"'));
  assert(generated.includes('/assets/images/hma/feature-graphic.webp'));
  assert(generated.includes(resolvePage(route, 'es').title));
  for (const lang of ['es', 'en']) assert(!renderPage(route, lang).includes('undefined'));
}
assert(renderPage('/ayuda/', 'en').includes('app-icon-128.webp'));
assert(renderPage('/ayuda/hurry-match-arena/', 'es').includes('logo-transparent-480.webp'));
assert(renderPage('/ayuda/hurry-match-arena/', 'en').includes('sizes="(max-width: 600px) 220px, 340px"'));
const futureGame = { id: 'future-game', name: 'Future Game', image: '/assets/images/hma/portada-promocional.png', description: { es: 'Otro juego', en: 'Another game' } };
GAMES.push(futureGame);
const futureArticle = { ...ARTICLES[0], id: 'FutureArticle', game: futureGame.id, slug: 'future-article' };
ARTICLES.push(futureArticle);
assert(renderPage('/ayuda/future-game/', 'en').includes('Future Game'));
assert(renderPage('/ayuda/future-game/future-article/', 'en').includes('/ayuda/future-game/?lang=en'));
assert(renderPage('/ayuda/future-game/future-article/', 'en').includes('Future Game'));
ARTICLES.pop(); GAMES.pop();
console.log('Help content, bilingual routes, published-only search, draft exclusion, rendering and generated metadata checks PASS.');
