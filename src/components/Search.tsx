import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { navEntries } from '../navigation';
import { distros } from '../data/distros';
import { searchableCommands } from '../data/commands';
import { lessons } from '../data/academy';
import { desktops } from '../data/desktops';
import { issues } from '../data/troubleshooting';
import { glossary } from '../data/glossary';
import { topics } from '../data/gaming';
import { useStore } from '../state';
import { slugify } from './ui';

const groups = ['Bereiche', 'Distributionen', 'Befehle', 'Academy', 'Desktops', 'Fehlerbehebung', 'Lexikon', 'Gaming'] as const;
type Group = typeof groups[number];
type Entry = { title: string; path: string; group: Group; summary: string; keywords?: string };
const all: Entry[] = [
  ...navEntries.map((entry): Entry => ({ title: entry.title, path: entry.path, group: 'Bereiche', summary: entry.summary })),
  ...distros.map((d): Entry => ({ title: d.name, path: '/distributionen/' + d.id, group: 'Distributionen', summary: d.tagline,
    keywords: [d.family, d.history, d.release, d.desktop, d.manager, d.requirements, d.arch, d.init, d.gaming, d.filesystem, ...d.advantages, ...d.useCases,
      ...d.install.flatMap(step => [step.title, step.body, step.command]), ...d.issues.map(issue => issue.body)].join(' ') })),
  ...searchableCommands.map((c): Entry => ({ title: c.code, path: '/befehle?befehl=' + encodeURIComponent(c.code) + (c.support?.length === 1 ? '&distro=' + c.support[0] : ''),
    group: 'Befehle', summary: c.explanation, keywords: [c.example, c.prerequisites, c.category, ...c.parameters].join(' ') })),
  ...lessons.map((lesson): Entry => ({ title: lesson.title, path: '/academy/' + lesson.id, group: 'Academy', summary: lesson.description,
    keywords: [lesson.level, lesson.task.text, ...lesson.sections.flatMap(section => [section.title, section.text, section.code])].join(' ') })),
  ...desktops.map((desktop): Entry => ({ title: desktop.name, path: '/desktops/' + desktop.id, group: 'Desktops', summary: desktop.summary,
    keywords: [desktop.kind, ...desktop.details, ...desktop.install].join(' ') })),
  ...issues.map(issue => ({ title: issue.title, path: '/fehlerbehebung/' + issue.id, group: 'Fehlerbehebung' as const, summary: issue.cause,
    keywords: [issue.area, issue.keywords, ...issue.fix, ...issue.diagnose.flatMap(step => [step.title, step.text, step.code])].join(' ') })),
  ...glossary.map(entry => ({ title: entry.term, path: '/lexikon/' + slugify(entry.term), group: 'Lexikon' as const, summary: entry.definition, keywords: entry.aliases?.join(' ') })),
  ...topics.map(topic => ({ title: topic.title, path: '/gaming#' + topic.id, group: 'Gaming' as const, summary: topic.text })),
];
const normal = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
function closeWord(a: string, b: string) {
  if (a.length < 3 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) [a, b] = [b, a];
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1)
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

const index = [...new Map(all.map(entry => [entry.path, entry])).values()].map(entry => ({
  entry, title: normal(entry.title), words: normal(entry.title).split(/[^a-z0-9]+/).filter(Boolean), summary: normal(entry.summary), body: normal(entry.keywords || ''),
}));
const byPath = new Map(index.map(({ entry }) => [entry.path, entry]));

function find(query: string, group: Group | '') {
  const needle = normal(query.trim());
  const tokens = needle.split(/\s+/).filter(Boolean);
  return index.flatMap(({ entry, title, words, summary, body }) => {
    if (group && group !== entry.group) return [];
    const scores = tokens.map(token => title.includes(token) ? 12
      : words.some(word => closeWord(token, word)) ? 7
      : summary.includes(token) ? 4 : body.includes(token) ? 1 : 0);
    if (scores.includes(0)) return [];
    const score = (title === needle ? 95 : title.startsWith(needle) ? 34 : title.includes(needle) ? 18 : 0)
      + scores.reduce<number>((sum, score) => sum + score, 0);
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score || a.entry.title.length - b.entry.title.length).slice(0, 24).map(x => x.entry);
}

export default function Search({ close }: { close: () => void }) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Group | ''>('');
  const [cursor, setCursor] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const changedRoute = useRef(false);
  const { recent } = useStore();
  const navigate = useNavigate();

  const results = useMemo(() => query.trim() || group ? find(query, group) :
    [...recent.flatMap(page => byPath.get(page.path) ? [byPath.get(page.path)!] : []), ...navEntries.slice(1, 9).map(entry => byPath.get(entry.path)!)].filter((entry, i, list) =>
      entry && list.findIndex(item => item?.path === entry.path) === i).slice(0, 10), [query, group, recent]);
  const selected = Math.min(cursor, Math.max(0, results.length - 1));

  useEffect(() => {
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const element = dialog.current;
    element?.showModal();
    input.current?.focus();
    return () => {
      if (element?.open) element.close();
      if (!changedRoute.current && active?.isConnected) active.focus();
    };
  }, []);
  useEffect(() => { document.getElementById('search-result-' + selected)?.scrollIntoView({ block: 'nearest' }); }, [selected]);

  function open(entry: Entry) {
    changedRoute.current = true;
    navigate(entry.path);
    close();
    window.requestAnimationFrame(() => document.getElementById('inhalt')?.focus({ preventScroll: true }));
  }
  return <dialog className="search-dialog" aria-labelledby="search-title" ref={dialog} onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === dialog.current) close(); }}>
    <h2 className="sr-only" id="search-title">Command Palette</h2>
    <form onSubmit={event => { event.preventDefault(); if (results[selected]) open(results[selected]); }}>
      <SearchIcon size={19} />
      <input ref={input} value={query} aria-label="Search the compendium" placeholder="Search commands, distributions and guides…" type="text"
        role="combobox" aria-autocomplete="list" aria-controls="search-results" aria-expanded={true} aria-activedescendant={results.length ? 'search-result-' + selected : undefined}
        onChange={event => { setQuery(event.target.value); setCursor(0); }}
        onKeyDown={event => {
          if (!results.length || !['ArrowDown', 'ArrowUp'].includes(event.key)) return;
          event.preventDefault();
          setCursor((selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
        }} />
      <button className="icon-button" type="button" aria-label="Close search" onClick={close}><X size={18} /></button>
    </form>
    <div className="section-nav search-filters" aria-label="Suchkategorie">
      {(['', ...groups] as const).map(item => <button key={item} type="button" className="chip" aria-pressed={group === item} onClick={() => { setGroup(item); setCursor(0); input.current?.focus(); }}>{item || 'Alles'}</button>)}
    </div>
    <ul className="results" id="search-results" role="listbox" aria-label="Suchergebnisse">
      {results.map((entry, i) => <li key={entry.path} id={'search-result-' + i} role="option" aria-selected={i === selected}>
        <button type="button" tabIndex={-1} onMouseMove={() => setCursor(i)} onClick={() => open(entry)} className={i === selected ? 'highlight' : ''}>
          <span className="result-info"><strong>{entry.title}</strong><small>{entry.summary}</small></span><span className="chip">{entry.group}</span>
        </button>
      </li>)}
    </ul>
    {!results.length && <p className="p-4" role="status">No results found.</p>}
    <div className="search-footer"><span><kbd>↑</kbd> <kbd>↓</kbd> auswählen · <kbd>Enter</kbd> öffnen</span><span><kbd>Esc</kbd> schließen</span></div>
  </dialog>;
}
