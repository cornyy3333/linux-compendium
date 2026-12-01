import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { distros } from '../src/data/distros.ts';
import { managers } from '../src/data/packages.ts';

const run = promisify(execFile);
const sourceFiles = (await readdir('src', { recursive: true })).filter(path => /\.tsx?$/.test(path));
const sourceUrls = (await Promise.all(sourceFiles.map(async path => {
  const source = await readFile('src/' + path, 'utf8');
  return source.match(/https?:\/\/[^"'`<>\s)]+/g) || [];
}))).flat();
const urls = [...new Set([
  ...distros.flatMap(({ site, download, docs, statusUrl }) => [site, download, docs, statusUrl]),
  ...managers.map(manager => manager.docs),
  ...sourceUrls,
].filter(Boolean))].sort();
const result = {};
let index = 0;

async function inspect(url) {
  try {
    const isRecoveryImage = url === 'https://aeondesktop.org/download';
    const { stdout } = await run('curl', [
      '-L', '-sS', '--connect-timeout', '8', '--max-time', '15',
      ...(isRecoveryImage ? ['--head'] : ['--max-filesize', '6000000']), '-w', '\nCHECK\t%{http_code}\t%{url_effective}\n', url,
    ], { maxBuffer: 7 * 1024 * 1024 });
    const fields = stdout.slice(stdout.lastIndexOf('\nCHECK\t') + 1).trim().split('\t');
    const code = Number(fields[1]) || 0;
    const final = fields[2];
    const title = stdout.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] || '';
    if (/just a moment|making sure you.re not a bot|verify (that )?you are human|attention required|request blocked|access denied|bot verification/i.test(title)) {
      return { code, final, note: 'Der Server zeigt beim automatisierten Abruf eine Browser- oder Zugriffsprüfung.' };
    }
    return { code, final, ...(code < 200 || code > 399 ? { note: 'Automatischer Abruf endete mit HTTP ' + code + '.' } : {}) };
  } catch {
    return { code: 0, note: 'Der automatische Abruf ist in dieser Umgebung fehlgeschlagen.' };
  }
}

async function worker() {
  while (index < urls.length) {
    const url = urls[index++];
    result[url] = await inspect(url);
  }
}
await Promise.all(Array.from({ length: 18 }, worker));
await writeFile('src/data/audit.json', JSON.stringify(Object.fromEntries(urls.map(url => [url, result[url]])), null, 2) + '\n');
const open = urls.filter(url => result[url].note);
console.log((urls.length - open.length) + ' von ' + urls.length + ' Quellen abrufbar.');
for (const url of open) console.log(result[url].code, url);
