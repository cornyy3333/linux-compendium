import { Link, useSearchParams } from 'react-router-dom';
import { distroById, distros } from '../data/distros';
import type { Distro } from '../data/distro-types';
import { DistroLogo, Empty, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';

const criteria: [string, (d: Distro) => string][] = [
  ['Paketmanager', d => d.manager], ['Systemanforderungen', d => d.requirements],
  ['Installationsaufwand', d => d.installEffort], ['Difficulty', d => ({ Einsteiger: 'Beginner', Fortgeschritten: 'Intermediate', Experte: 'Advanced' })[d.difficulty]],
  ['Benutzerfreundlichkeit', d => d.usability],
  ['Stabilität', d => d.stability], ['Gaming', d => d.gaming], ['Anpassbarkeit', d => d.customization],
  ['Update-Modell', d => d.release], ['Desktop', d => d.desktop], ['Community', d => d.community],
  ['Hardwareunterstützung', d => d.hardware], ['Architektur', d => d.arch],
];

function selectedIds(params: URLSearchParams) {
  const raw = params.has('d') ? params.getAll('d') : ['ubuntu', 'fedora'];
  return Array.from({ length: 4 }, (_, i) => raw[i] || '');
}

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const ids = selectedIds(params);
  const selected = [...new Set(ids)].flatMap(id => distroById.get(id) ? [distroById.get(id)!] : []);
  function choose(index: number, value: string) {
    const next = selectedIds(new URLSearchParams(window.location.search)).map((id, i) => i === index ? value : id);
    setParams(next.map((id): [string, string] => ['d', id]), { replace: true });
  }

  return <>
    <PageHeading title="Distributionsvergleich" description="Stelle bis zu vier Profile nebeneinander. Installationsweg, Release-Modell und dokumentierte Anforderungen machen die Unterschiede sichtbar." />
    <div className="compare-selects">{ids.map((id, i) => <label className="field" key={i}>Distribution {i + 1}
      <select value={id} onChange={event => choose(i, event.target.value)}>
        <option value="">Auswählen</option>{distros.map(d => <option key={d.id} value={d.id} disabled={d.id !== id && ids.includes(d.id)}>{d.name}</option>)}
      </select>
    </label>)}</div>
    {selected.length ? <div tabIndex={0} className="table-wrap comparison" aria-label="Vergleichstabelle">
      <table>
        <thead><tr><th scope="col">Kriterium</th>{selected.map(d => <th key={d.id} scope="col">
          <Link to={'/distributionen/' + d.id} className="pronounced-heading"><DistroLogo distro={d} size={25} />{d.name}</Link>
        </th>)}</tr></thead>
        <tbody>{criteria.map(([label, get]) => <tr key={label}><th scope="row">{label}</th>{selected.map(d => <td key={d.id}><GlossaryText text={get(d)} /></td>)}</tr>)}
          <tr><th scope="row">Dokumentation</th>{selected.map(d => <td key={d.id}><a className="text-link" target="_blank" rel="noopener noreferrer" href={d.docs}>{d.name} · Projekt-Dokumentation</a></td>)}</tr>
        </tbody>
      </table>
    </div> : <Empty title="Wähle Distributionen für den Vergleich">Die Profile werden in einer gemeinsamen Tabelle angezeigt.</Empty>}
  </>;
}
