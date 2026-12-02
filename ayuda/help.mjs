import { HELP_ORIGIN, helpUrl, searchArticles } from './content.mjs';
import { COPY, card, escape, renderPage, resolvePage } from './render.mjs';
const route = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
const language = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'es';
const copy = COPY[language];
const page = resolvePage(route, language);
document.documentElement.lang = language;
document.title = page.title;
function meta(selector, value) { const element = document.querySelector(selector); if (element) element.content = value; }
meta('meta[name="description"]', page.description);
meta('meta[property="og:title"]', page.title);
meta('meta[property="og:description"]', page.description);
meta('meta[property="og:image"]', HELP_ORIGIN + page.image);
meta('meta[property="og:image:alt"]', page.title);
meta('meta[property="og:locale"]', language === 'en' ? 'en_US' : 'es_CO');
meta('meta[property="og:url"]', HELP_ORIGIN + helpUrl(route, language));
document.querySelector('link[rel="canonical"]').href = HELP_ORIGIN + helpUrl(route, language);
document.querySelector('#help-app').innerHTML = renderPage(route, language);
document.querySelector('.skip-link').textContent = language === 'es' ? 'Saltar al contenido' : 'Skip to content';
const search = document.querySelector('#help-search');
const category = document.querySelector('#help-category');
function updateResults() {
  const results = searchArticles(search.value, language, page.game?.id || null, category.value);
  document.querySelector('#help-results').innerHTML = results.length ? results.map(article => card(article, language)).join('') : `<p class="help-empty">${escape(copy.empty)}</p>`;
  document.querySelector('#results-heading').textContent = search.value || category.value ? copy.results : copy.featured;
  document.querySelector('#help-result-count').textContent = `${results.length} ${copy.count}`;
}
if (search && category) {
  search.addEventListener('input', updateResults);
  category.addEventListener('change', updateResults);
  document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => {
    category.value = button.dataset.category; updateResults();
    search.focus({ preventScroll: true }); document.querySelector('#search-heading').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }));
}
