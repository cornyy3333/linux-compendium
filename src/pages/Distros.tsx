import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Columns3, Compass } from 'lucide-react';
import { distros } from '../data/distros';
import { DistroLogo, Empty, PageHeading } from '../components/ui';
import DistroRoulette from '../components/DistroRoulette';
import { updateFilter } from '../navigation';

export default function Distros() {
  const [params, setParams] = useSearchParams();
  const [comparison, setComparison] = useState<string[]>([]);
  const compareUrl = '/vergleich?' + new URLSearchParams(comparison.map(id => ['d', id]));
  const query = params.get('q') || '';
  const family = params.get('familie') || '';
  const difficulty = params.get('niveau') || '';
  const state = params.get('status') || '';
  const filtered = useMemo(() => distros.filter(distro => {
    const haystack = [distro.name, distro.base, distro.tagline, distro.desktop, distro.manager, distro.specialty, ...distro.useCases].join(' ').toLowerCase();
    return query.trim().toLowerCase().split(/\s+/).every(token => haystack.includes(token))
      && (!family || family === distro.family) && (!difficulty || difficulty === distro.difficulty)
      && (!state || (state === 'Spezialdistribution' ? distro.specialty : state === distro.status));
  }), [query, family, difficulty, state]);

  function set(key: string, value: string) {
    setParams(updateFilter(key, value), { replace: true });
  }
  return <>
    <PageHeading title="Distributionen" description="50 Profile mit Installationsanleitungen und Projektstatus.">
      <Link to="/finder" className="button button-primary"><Compass size={17} />Finder</Link>
      <Link to="/vergleich" className="button button-secondary"><Columns3 size={17} />Vergleichen</Link>
    </PageHeading>
    <DistroRoulette />
    <div className="filters">
      <label>Distribution suchen<input type="search" placeholder="z. B. Mint, KDE, Server …" value={query} onChange={event => set('q', event.target.value)} /></label>
      <label>Familie<select value={family} onChange={event => set('familie', event.target.value)}>
        <option value="">Alle Familien</option>{['Debian', 'Arch', 'Fedora', 'SUSE', 'Andere'].map(x => <option key={x}>{x}</option>)}
      </select></label>
      <label>Niveau<select value={difficulty} onChange={event => set('niveau', event.target.value)}>
        <option value="">Alle Stufen</option>{['Einsteiger', 'Fortgeschritten', 'Experte'].map(x => <option key={x}>{x}</option>)}
      </select></label>
      <label>Projektstatus<select value={state} onChange={event => set('status', event.target.value)}>
        <option value="">Alle Profile</option>{['Aktiv', 'Eingestellt', 'Spezialdistribution'].map(x => <option key={x}>{x}</option>)}
      </select></label>
    </div>
    <p aria-live="polite" className="filter-count">{filtered.length} von {distros.length} Profilen</p>
    <div className="compare-toolbar" aria-label="Compare selected distributions">
      <span aria-live="polite">{comparison.length ? comparison.map(id => distros.find(d => d.id === id)?.name).join(', ') : 'Select up to three distributions to compare.'}</span>
      {comparison.length > 0 && <button className="button button-secondary" type="button" onClick={() => setComparison([])}>Clear selection</button>}
      {comparison.length >= 2 && <Link to={compareUrl} className="button button-primary"><Columns3 size={16} />Compare selected</Link>}
    </div>
    {filtered.length ? <div className="directory">
      {filtered.map(d => <div className="distro-directory-row" key={d.id}><Link to={'/distributionen/' + d.id} className="distro-card">
        <div className="distro-card-header"><DistroLogo distro={d} size={28} /><div><h3>{d.name}</h3><p>{d.family} · {d.difficulty}</p></div></div>
        <p className="distro-card-body">{d.tagline}</p>
        {(d.status === 'Eingestellt' || d.specialty) && <span className={'chip' + (d.status === 'Eingestellt' ? ' warning' : '')}>{d.status === 'Eingestellt' ? d.status : d.specialty}</span>}
      </Link>
      <label className="inline-check compare-check">
        <input type="checkbox" checked={comparison.includes(d.id)} disabled={comparison.length >= 3 && !comparison.includes(d.id)}
          onChange={() => setComparison(current => current.includes(d.id) ? current.filter(id => id !== d.id) : [...current, d.id].slice(0, 3))} />
        Compare<span className="sr-only"> {d.name}</span>
      </label>
      </div>)}
    </div> : <Empty>Ändere deine Suche oder deine Filter.</Empty>}
  </>;
}
