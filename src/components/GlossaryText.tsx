import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { slugify } from './ui';

type Index = { regex: RegExp; ids: Map<string, string> };
const ready = import('../data/glossary').then(({ glossary }): Index => {
  const ids = new Map<string, string>();
  const terms = glossary.flatMap(({ term, aliases }) => [term, ...(aliases || [])].map(key => [key, slugify(term)]));
  for (const [key, value] of terms) if (key.length > 2 && !ids.has(key.toLowerCase())) ids.set(key.toLowerCase(), value);
  const pattern = [...ids.keys()].sort((a, b) => b.length - a.length).map(t => t.replace(/[.*+?^$${}()|[\]\\]/g, '\\$&')).join('|');
  return { ids, regex: new RegExp('(?<![\\p{L}\\p{N}_])(' + pattern + ')(?![\\p{L}\\p{N}_])', 'giu') };
});
let loaded: Index | undefined;
void ready.then(index => { loaded = index; });

export function GlossaryText({ text }: { text: string }) {
  const [index, setIndex] = useState(loaded);
  useEffect(() => { void ready.then(setIndex); }, []);
  if (!index || text.length < 12) return <>{text}</>;
  const parts = text.split(index.regex);
  const seen = new Set<string>();
  const limit = Math.max(1, Math.ceil(text.length / 120));
  return <>{parts.map((part, i) => {
    const id = i % 2 === 1 ? index.ids.get(part.toLowerCase()) : undefined;
    if (!id || seen.size >= limit || seen.has(id)) return part;
    seen.add(id);
    return <Link key={i} className="term" to={'/lexikon/' + id}>{part}</Link>;
  })}</>;
}
