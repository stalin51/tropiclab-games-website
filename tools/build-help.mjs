import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { HELP_ORIGIN, GAMES, helpUrl, articlePath, publishedArticles } from '../ayuda/content.mjs';
import { COPY, escape, renderPage, resolvePage } from '../ayuda/render.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const routes = ['/ayuda/', ...GAMES.map(game => `/ayuda/${game.id}/`), ...publishedArticles().map(articlePath)];
for (const route of routes) {
  const page = resolvePage(route, 'es');
  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#071522"><title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"><meta property="og:type" content="${page.article ? 'article' : 'website'}"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:locale" content="es_CO"><meta property="og:site_name" content="TropicLab Games"><meta property="og:image" content="${HELP_ORIGIN}${page.image}"><meta property="og:image:width" content="1024"><meta property="og:image:height" content="500"><meta property="og:image:alt" content="${escape(page.title)}"><meta property="og:url" content="${HELP_ORIGIN}${helpUrl(route)}"><link rel="canonical" href="${HELP_ORIGIN}${helpUrl(route)}"><link rel="alternate" hreflang="es" href="${HELP_ORIGIN}${helpUrl(route, 'es')}"><link rel="alternate" hreflang="en" href="${HELP_ORIGIN}${helpUrl(route, 'en')}"><link rel="alternate" hreflang="x-default" href="${HELP_ORIGIN}${helpUrl(route)}"><link rel="icon" type="image/jpeg" href="/assets/images/tropiclab-games-logo.jpg"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/brand.css"><link rel="stylesheet" href="/ayuda/help.css"><script type="module" src="/ayuda/help.mjs"></script></head>
<body class="help-page"><a class="skip-link" href="#contenido">Saltar al contenido</a><div id="help-app">${renderPage(route, 'es')}</div><noscript><p class="help-main">${COPY.es.noScript}</p></noscript></body></html>\n`;
  await mkdir(root + route.slice(1), { recursive: true });
  await writeFile(root + route.slice(1) + 'index.html', html.replace(/[ \t]+$/gm, ''));
}
console.log(`Generated ${routes.length} static help pages. No deployment executed.`);
