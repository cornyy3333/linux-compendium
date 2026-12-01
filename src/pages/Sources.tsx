import { Link } from 'react-router-dom';
import { distros } from '../data/distros';
import { desktops } from '../data/desktops';
import { distroMedia, type Media } from '../data/media';
import { reviewDate, sourceAudit } from '../data/verification';
import { External, PageHeading } from '../components/ui';

const mediaRows: { name: string; path: string; media?: Media }[] = [
  ...distros.map(d => ({ name: d.name, path: '/distributionen/' + d.id, media: distroMedia[d.id] })),
  ...desktops.map(d => ({ name: d.name, path: '/desktops/' + d.id, media: d.media })),
];
const open = Object.entries(sourceAudit).filter(([, row]) => row.note || !row.code || row.code >= 400);

export default function Sources() {
  return <article>
    <PageHeading title="Quellen & Medien" description={'Projektquellen, Bildnachweise und redaktioneller Stand vom ' + reviewDate + '.'} />
    <section className="content-section readable">
      <h2>Redaktion und Überprüfung</h2>
      <p>Distributionsprofile stützen sich auf offizielle Projektseiten, Release-Meldungen, Downloadseiten und Handbücher. Wo Mindestwerte je nach Edition variieren, nennt das Profil den Kontext oder verweist auf den offiziellen Hardwareleitfaden. Software und unterstützte Geräte können sich zwischen Releases ändern.</p>
      <p>Ein geprüfter URL-Abruf bestätigt die Erreichbarkeit. Angaben zum Projektstatus basieren auf den verlinkten Release-Hinweisen und Entwicklungsmeldungen. Installation und Treiberauswahl sind für Hardware und Edition anhand des jeweiligen Handbuchs zu prüfen.</p>
      <p>ArcoLinux bleibt als eingestelltes Archivprofil enthalten. Bei individuell geschützten Marken und unklarer Weiterverbreitungslizenz zeigen die Profile einen Quellenverweis. Historische Screenshots tragen eine Versions- oder Herkunftsangabe.</p>
      {open.length > 0 && <details className="mt-3"><summary className="text-link">Eingeschränkte automatische Abrufe ({open.length})</summary><ul className="linked-list">
        {open.map(([url, row]) => <li className="py-1" key={url}><External href={url}>{new URL(url).hostname + new URL(url).pathname}</External><p className="text-sm">{row.note || (row.code ? 'HTTP ' + row.code : 'Abruf fehlgeschlagen')}</p></li>)}
      </ul></details>}
    </section>
    <section className="content-section">
      <h2>Bildnachweise</h2>
      <div tabIndex={0} className="table-wrap mt-3" aria-label="Bildquellen und Lizenzen">
        <table><thead><tr><th scope="col">Profil</th><th scope="col">Logo</th><th scope="col">Screenshot</th></tr></thead>
          <tbody>{mediaRows.map(row => <tr key={row.path}><th scope="row"><Link to={row.path} className="text-link">{row.name}</Link></th>
            <td>{row.media?.logoSource ? <External href={row.media.logoSource}>{row.media.logo ? 'Quelle' : 'Offizielle Marke'}</External> : '—'}{row.media?.logoLicense && <p className="text-sm">{row.media.logoLicense}</p>}</td>
            <td>{row.media?.screenshotSource ? <External href={row.media.screenshotSource}>{row.media.screenshotLabel || 'Quelle'}</External> : '—'}{row.media?.screenshotLicense && <p className="text-sm">{row.media.screenshotLicense}</p>}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </section>
  </article>;
}
