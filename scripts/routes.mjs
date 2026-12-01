import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { distros } from '../src/data/distros.ts';
import { desktops } from '../src/data/desktops.ts';
import { lessons } from '../src/data/academy.ts';
import { issues } from '../src/data/troubleshooting.ts';
import { glossary } from '../src/data/glossary.ts';

const slugify = term => term.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const indexed = [
  ['distributionen', distros], ['desktops', desktops], ['academy', lessons],
  ['fehlerbehebung', issues], ['lexikon', glossary.map(({ term }) => ({ id: slugify(term) }))],
];
const routes = ['roadmap', 'history', 'grundlagen', 'befehle', 'pakete/uebersetzer', 'terminal', 'finder', 'vergleich', 'quiz', 'stammbaum', 'gaming', 'installation', 'sammlung', 'quellen',
  ...indexed.flatMap(([section, entries]) => [section, ...entries.map(item => section + '/' + item.id)]),
];
await Promise.all(routes.map(async route => {
  const target = 'dist/' + route;
  await mkdir(target, { recursive: true });
  await copyFile('dist/index.html', target + '/index.html');
}));
await copyFile('dist/index.html', 'dist/404.html');
await writeFile('dist/_redirects', '/* /index.html 200\n');
console.log(routes.length + ' direkte URLs für statisches Hosting vorbereitet.');
