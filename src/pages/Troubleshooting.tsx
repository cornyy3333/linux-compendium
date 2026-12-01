import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Wrench } from 'lucide-react';
import { issues, type Issue } from '../data/troubleshooting';
import { Callout, CodeBlock, Empty, External, Favorite, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';
import { useDocument } from '../components/useDocument';
import { updateFilter } from '../navigation';

function IssuePage({ issue }: { issue: Issue }) {
  const path = '/fehlerbehebung/' + issue.id;
  useDocument(issue.title, path);
  return <article>
    <PageHeading title={issue.title} trail={[{ text: 'Fehlerbehebung', to: '/fehlerbehebung' }]}>
      <Favorite path={path} title={issue.title} />
    </PageHeading>
    <section className="content-section readable"><h2>Mögliche Ursache</h2><p><GlossaryText text={issue.cause} /></p></section>
    <section className="content-section"><h2>Diagnose</h2><ol className="steps">
      {issue.diagnose.map(step => <li key={step.title}><h3>{step.title}</h3><p><GlossaryText text={step.text} /></p>{step.code && <CodeBlock code={step.code} />}</li>)}
    </ol></section>
    <section className="content-section readable">
      <h2>Lösung</h2>
      {issue.warning && <Callout title="Vor Änderungen beachten" warning>{issue.warning}</Callout>}
      <ol>{issue.fix.map(text => <li key={text}><GlossaryText text={text} /></li>)}</ol>
      <div className="mt-3"><External href={issue.docs}>Offizielle Dokumentation</External></div>
    </section>
  </article>;
}

export default function Troubleshooting() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const area = params.get('bereich') || '';
  const found = issues.filter(issue => (!area || issue.area === area)
    && q.trim().toLowerCase().split(/\s+/).every(word => [issue.title, issue.keywords, issue.cause, issue.area, ...issue.fix].join(' ').toLowerCase().includes(word)));
  if (id) {
    const item = issues.find(issue => issue.id === id);
    return item ? <IssuePage issue={item} /> : <Empty title="Problem nicht gefunden"><Link to="/fehlerbehebung">Alle Artikel</Link></Empty>;
  }
  function set(key: string, value: string) {
    setParams(updateFilter(key, value), { replace: true });
  }
  return <>
    <PageHeading title="Linux Troubleshooting Center" description="Häufige Probleme eingrenzen. Die Anleitungen beginnen mit lesenden Diagnosebefehlen und führen zu passenden Lösungen." />
    <div className="filters">
      <label>Problem suchen<input type="search" value={q} placeholder="z. B. kein Ton, GRUB, WLAN …" onChange={event => set('q', event.target.value)} /></label>
      <label>Bereich<select value={area} onChange={event => set('bereich', event.target.value)}>
        <option value="">Alle Bereiche</option>{[...new Set(issues.map(issue => issue.area))].sort().map(item => <option key={item}>{item}</option>)}
      </select></label>
    </div>
    <p className="filter-count" aria-live="polite">{found.length} Artikel</p>
    {found.length ? <div className="cards-grid">{found.map(issue => <Link to={'/fehlerbehebung/' + issue.id} key={issue.id} className="list-card">
      <Wrench size={18} color="var(--accent)" /><span className="chip">{issue.area}</span><h3>{issue.title}</h3><p>{issue.cause}</p>
    </Link>)}</div> : <Empty>Versuche einen anderen Suchbegriff.</Empty>}
  </>;
}
