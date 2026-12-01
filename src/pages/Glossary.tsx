import { Link, useParams, useSearchParams } from 'react-router-dom';
import { glossary } from '../data/glossary';
import { Empty, Favorite, PageHeading, slugify } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';
import { useDocument } from '../components/useDocument';
import { updateFilter } from '../navigation';

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
function TermPage({ entry }: { entry: typeof glossary[number] }) {
  const path = '/lexikon/' + slugify(entry.term);
  useDocument(entry.term, path);
  const index = glossary.indexOf(entry);
  const adjacent = [glossary[index - 1], glossary[index + 1]].filter(Boolean);
  return <article>
    <PageHeading title={entry.term} trail={[{ text: 'Linux-Lexikon', to: '/lexikon' }]}><Favorite path={path} title={entry.term} /></PageHeading>
    <div className="panel readable">
      <p><GlossaryText text={entry.definition} /></p>
      {!!entry.aliases?.length && <p className="mt-3"><b>Weitere Bezeichnungen</b> {entry.aliases.join(', ')}</p>}
    </div>
    <div className="button-row mt-4">
      <Link to="/lexikon" className="button button-secondary">Alle Begriffe</Link>
      {adjacent.map(term => <Link key={term.term} to={'/lexikon/' + slugify(term.term)} className="button button-secondary">{term.term}</Link>)}
    </div>
  </article>;
}

export default function Glossary() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const letter = params.get('buchstabe') || '';
  if (id) {
    const entry = glossary.find(term => slugify(term.term) === id);
    return entry ? <TermPage entry={entry} /> : <Empty title="Eintrag nicht gefunden"><Link to="/lexikon">Alle Begriffe</Link></Empty>;
  }
  const groupFor = (term: string) => normalize(term)[0]?.toUpperCase() || '#';
  const letters = [...new Set(glossary.map(entry => groupFor(entry.term)))];
  const filtered = glossary.filter(entry => (!letter || groupFor(entry.term) === letter)
    && normalize(q.trim()).split(/\s+/).every(word => normalize([entry.term, entry.definition, ...(entry.aliases || [])].join(' ')).includes(word)));
  function change(key: string, value: string) {
    setParams(updateFilter(key, value), { replace: true });
  }
  return <>
    <PageHeading title="Linux-Lexikon" description={glossary.length + ' alphabetisch sortierte Fachbegriffe zu Linux, Terminal, Verwaltung und Desktop.'} />
    <div className="filters"><label>Begriff suchen<input type="search" placeholder="z. B. Kernel, UEFI, Repository …" value={q} onChange={event => change('q', event.target.value)} /></label></div>
    <nav className="section-nav" aria-label="Anfangsbuchstabe">
      {['', ...letters].map(item => <button type="button" className="chip" key={item} aria-pressed={item === letter} onClick={() => change('buchstabe', item)}>{item || 'Alle'}</button>)}
    </nav>
    <p aria-live="polite" className="filter-count">{filtered.length} Begriffe</p>
    {filtered.length ? letters.filter(item => filtered.some(entry => groupFor(entry.term) === item)).map(item => <section key={item} className="content-section">
      <h2>{item}</h2>
      <div className="two-columns mt-3">{filtered.filter(entry => groupFor(entry.term) === item).map(entry => <div className="panel" key={entry.term}>
        <h3><Link className="text-link !text-base" to={'/lexikon/' + slugify(entry.term)}>{entry.term}</Link></h3>
        <p>{entry.definition}</p>
      </div>)}</div>
    </section>) : <Empty>Entferne einen Filter oder verwende einen anderen Suchbegriff.</Empty>}
  </>;
}
