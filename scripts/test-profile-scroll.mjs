import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const shell = await readFile(new URL('../applebook-tg-shell.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../applebook-tg.css', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

assert.match(shell, /h\.toggle\('tg-profile-scroll',p==='prof'\)/,
  'profile route must enable the dedicated scroll mode');
assert.match(css, /html\.tg-on\.tg-profile-scroll #ct\{[^}]*overflow-y:auto/s,
  'profile content must be vertically scrollable');
assert.match(css, /html\.tg-on\.tg-profile-scroll #mn\{[^}]*height:100dvh/s,
  'profile scroll viewport must have a bounded height');
assert.match(css, /overscroll-behavior-y:contain/,
  'profile scrolling must not unexpectedly chain to the page');
assert.match(html, /applebook-tg\.css\?v=20261230-v61/,
  'updated profile scroll CSS must bypass stale browser cache');
assert.match(html, /applebook-tg-shell\.js\?v=20261230-v61/,
  'updated route handling must bypass stale browser cache');
console.log('Profile scroll regression checks passed.');
