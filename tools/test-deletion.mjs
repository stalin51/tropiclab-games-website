import assert from 'node:assert/strict';
import {readFile, access} from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const directory = 'privacy/hurry-match-arena/delete-account';
const html = await readFile(path.join(root,directory,'index.html'),'utf8');
assert(html.includes('<html lang="es">'));
assert(html.includes('lang="en"'));
assert(html.includes('contacto@tropiclabgames.com'));
assert(html.includes('180 días') && html.includes('30 días'));
assert(html.includes('No necesitas tener el juego instalado'));
assert(html.includes('no envía formularios'));
assert(!/<form\b|fetch\(|<script\b/i.test(html), 'email requests must not pretend to be submitted to a backend');
for (const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (/^(?:https?:|mailto:|#)/.test(href)) continue;
  let target = href.split(/[?#]/)[0];
  target = target.startsWith('/') ? path.join(root,target) : path.join(root,directory,target);
  if (target.endsWith(path.sep)) target += 'index.html';
  await access(target);
}
const privacy = await readFile(path.join(root,'privacy/hurry-match-arena/index.html'),'utf8');
assert(privacy.includes('/privacy/hurry-match-arena/delete-account/'));
assert(privacy.includes('/privacy/hurry-match-arena/delete-account/#english'));
console.log('PASS: ES/EN deletion page, email flow without false submission, retention, privacy links and local assets');
