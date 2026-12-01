import { useDeferredValue, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Languages } from 'lucide-react';
import { categories, type CommandEntry } from '../data/command-types';
import { commands, searchableCommands } from '../data/commands';
import { distroById, distros } from '../data/distros';
import { packagesFor } from '../data/packages';
import { Callout, CodeBlock, CopyButton, Empty, External, Facts, Favorite, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';
import { useDocument } from '../components/useDocument';
import { updateFilter } from '../navigation';

const pageSize = 18;
export function commandLink(code: string, distro?: string) {
  return '/befehle?befehl=' + encodeURIComponent(code) + (distro ? '&distro=' + encodeURIComponent(distro) : '');
}

export default function Commands() {
  const [params, setParams] = useSearchParams();
  const selected = distroById.get(params.get('distro') || '');
  const activeCommand = params.get('befehl') || '';
  const query = params.get('q') || '';
  const queryDeferred = useDeferredValue(query);
  const category = params.get('kategorie') || '';
  const level = params.get('niveau') || '';
  const [page, setPage] = useState(1);

  function change(key: string, value: string) {
    setPage(1);
    setParams(updateFilter(key, value, 'befehl'), { replace: true });
  }

  const available: CommandEntry[] = selected
    ? [...packagesFor(selected), ...commands.filter(c => c.category !== 'Paketverwaltung'
      && (!c.support || c.support.includes(selected.id))
      && (!c.requires || selected.init.toLowerCase().includes(c.requires.toLowerCase())))]
    : searchableCommands;
  const terms = queryDeferred.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = [...new Map(available.filter(c => {
    if (activeCommand) return c.code === activeCommand;
    const text = [c.code, c.explanation, c.example, c.prerequisites, c.category, ...c.parameters].join(' ').toLowerCase();
    return (!category || c.category === category) && (!level || (c.level || 'Einsteiger') === level)
      && terms.every(value => text.includes(value));
  }).map(entry => [entry.code, entry])).values()];
  if (terms.length) {
    const rank = (entry: CommandEntry) => terms.filter(term => entry.code.toLowerCase().includes(term)).length;
    found.sort((a, b) => rank(b) - rank(a));
  }
  const activeEntry = activeCommand ? found[0] : undefined;
  useDocument(activeEntry?.code, activeEntry ? commandLink(activeEntry.code, selected?.id) : undefined);
  const maxPage = Math.max(1, Math.ceil(found.length / pageSize));
  const currentPage = Math.min(page, maxPage);

  function paginate(value: number) {
    setPage(value);
    document.getElementById('befehlsliste')?.scrollIntoView({ block: 'start' });
  }

  return <>
    <PageHeading title="Befehlsbibliothek" description="Linux-Befehle mit praktischen Beispielen, Parametern und Voraussetzungen. Wähle eine Distribution für passende Paketbefehle.">
      <Link to="/pakete/uebersetzer" className="button button-secondary"><Languages size={17} />Übersetzer</Link>
    </PageHeading>
    <div className="filters">
      <label>Befehl suchen<input type="search" value={query} placeholder="z. B. grep, Speicher, apt …" onChange={e => change('q', e.target.value)} /></label>
      <label>Distribution<select value={selected?.id || ''} onChange={e => change('distro', e.target.value)}>
        <option value="">Alle Distributionen</option>{distros.map(d => <option value={d.id} key={d.id}>{d.name}</option>)}
      </select></label>
      <label>Kategorie<select value={category} onChange={e => change('kategorie', e.target.value)}>
        <option value="">Alle Kategorien</option>{categories.map(c => <option key={c}>{c}</option>)}
      </select></label>
      <label>Niveau<select value={level} onChange={e => change('niveau', e.target.value)}>
        <option value="">Alle Stufen</option>{['Einsteiger', 'Fortgeschritten', 'Experte'].map(l => <option key={l}>{l}</option>)}
      </select></label>
    </div>
    <Callout title="Berechtigungen und sudo"><GlossaryText text="Viele Befehle laufen mit normalen Benutzerrechten. Nur Verwaltungsschritte benötigen Root-Rechte. Je nach Distribution und Einrichtung stehen sudo, doas oder eine Root-Shell zur Verfügung." /></Callout>
    {selected && <p className="page-intro text-sm"><b>{selected.name}</b> · {selected.manager}. Paketquellen und Systemdienste hängen von Edition und Konfiguration ab.</p>}
    {activeCommand && <button className="button button-secondary mt-3" onClick={() => change('befehl', '')}>Alle passenden Befehle</button>}
    <div id="befehlsliste" className="mt-4">
      <p className="filter-count" aria-live="polite">{found.length} {found.length === 1 ? 'Befehl' : 'Befehle'}</p>
      {found.length ? <div className="stack">
        {found.slice((currentPage - 1) * pageSize, currentPage * pageSize).map(entry => <CommandCard key={entry.code + (activeCommand ? ':detail' : '')} entry={entry} openInitially={!!activeCommand} distro={selected?.id} />)}
      </div> : <Empty>Ändere die Filter oder suche nach einem anderen Begriff.</Empty>}
    </div>
    {maxPage > 1 && <nav aria-label="Ergebnisseiten" className="pagination">
      <button type="button" className="button button-secondary" disabled={currentPage === 1} onClick={() => paginate(currentPage - 1)}>Zurück</button>
      <span>Seite {currentPage} von {maxPage}</span>
      <button type="button" className="button button-secondary" disabled={currentPage === maxPage} onClick={() => paginate(currentPage + 1)}>Weiter</button>
    </nav>}
  </>;
}

function CommandCard({ entry, openInitially, distro }: { entry: CommandEntry; openInitially: boolean; distro?: string }) {
  const [open, setOpen] = useState(openInitially);
  const support = entry.support?.map(id => distroById.get(id)?.name || id).join(', ');
  const manager = 'packageManager' in entry ? String(entry.packageManager) : '';
  return <article className="command-card">
    <div className="command-row">
      <button type="button" className="command-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <ChevronRight size={15} aria-hidden="true" /><code>{entry.code}</code>
      </button>
      <span className="chip">{entry.category}</span>
      {entry.root && <span className="chip warning">Root</span>}
      <CopyButton value={entry.code} compact />
      <Favorite path={commandLink(entry.code, distro)} title={entry.code} iconOnly />
    </div>
    <p><GlossaryText text={entry.explanation} /></p>
    {open && <div className="command-detail">
      <CodeBlock code={entry.example || entry.code} label="Praxisbeispiel" />
      <Facts rows={[
        ['Parameter', entry.parameters.length ? <ul>{entry.parameters.map(p => <li key={p}>{p}</li>)}</ul> : 'Keine Parameter im Beispiel'],
        ['Distributionen', support || (manager ? 'Systeme mit ' + manager + ' und passenden Paketquellen' : entry.requires ? 'Systeme mit ' + entry.requires : 'Linux-Systeme mit den unten genannten Werkzeugen')],
        ['Voraussetzungen', entry.prerequisites || 'Das genannte Programm muss installiert und im PATH verfügbar sein.'],
        ['Root-Rechte', entry.root ? 'Für diese Aktion erforderlich' : 'Für dieses Beispiel nicht erforderlich'],
        ['Schwierigkeit', entry.level || 'Einsteiger'],
        ['Risiko', entry.risk || 'Keine Änderung am System durch dieses Beispiel vorgesehen.'],
      ]} />
      {entry.source && <External href={entry.source}>Referenz</External>}
    </div>}
  </article>;
}
