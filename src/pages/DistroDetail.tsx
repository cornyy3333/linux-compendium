import { assetUrl } from '../asset-url';
import NotFound from '../components/NotFound';
import { Link, useParams } from 'react-router-dom';
import { Columns3, Download } from 'lucide-react';
import { distroById } from '../data/distros';
import { distroMedia } from '../data/media';
import { reviewDate, sourceAudit } from '../data/verification';
import { Breadcrumbs, Callout, CodeBlock, DistroLogo, External, Facts, Favorite } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';
import { useDocument } from '../components/useDocument';

const sections = [
  ['profil', 'Profil'], ['installation', 'Installation'], ['befehle', 'Befehle'],
  ['probleme', 'Fehlerbehebung'], ['quellen', 'Quellen'],
];

export default function DistroDetail() {
  const { id = '' } = useParams();
  const d = distroById.get(id);
  const path = '/distributionen/' + id;
  useDocument(d?.name, path);
  if (!d) return <NotFound />;

  const media = distroMedia[id];
  const parent = d.parent && distroById.get(d.parent);
  const sourceLinks = [
    ['Projektwebsite', d.site], ['Downloadseite', d.download], ['Dokumentation', d.docs], ['Statusbeleg', d.statusUrl],
  ].filter(([, url]) => url);
  return <article>
    <header className="page-heading">
      <Breadcrumbs items={[{ text: 'Distributionen', to: '/distributionen' }, { text: d.name }]} />
      <div className="heading-flex">
        <div><div className="distro-title"><DistroLogo distro={d} size={54} /><h1>{d.name}</h1></div><p className="page-intro"><GlossaryText text={d.tagline} /></p></div>
        <div className="heading-actions">
          <Favorite path={path} title={d.name} />
          <Link to={'/vergleich?d=' + d.id} className="button button-secondary"><Columns3 size={16} />Vergleichen</Link>
        </div>
      </div>
    </header>
    <div className="distro-meta">
      <span className={'chip ' + (d.status === 'Aktiv' ? 'success' : 'warning')}>{d.status}</span>
      {d.specialty && <span className="chip">{d.specialty}</span>}
      <span className="chip">{d.difficulty}</span>
      <span className="chip">{d.release}</span>
    </div>
    <nav aria-label="In diesem Profil" className="section-nav">{sections.map(([id, label]) => <a href={'#' + id} className="chip" key={id}>{label}</a>)}</nav>
    {d.status === 'Eingestellt' && <Callout warning title="Projektarchiv">
      Die offizielle Pflege ist beendet. Für eine neue Installation kommen die aktiven Projekte <Link className="text-link" to="/distributionen/endeavouros">EndeavourOS</Link> und <Link className="text-link" to="/distributionen/arch-linux">Arch Linux</Link> infrage.
    </Callout>}
    <section className="content-section" id="profil">
      <div className="section-head"><h2>Profil</h2>{d.download && <a href={d.download} target="_blank" rel="noopener noreferrer" className="button button-primary"><Download size={17} />Offizieller Download</a>}</div>
      <div className={media?.screenshot ? 'detail-hero-grid' : 'readable'}>
        <Facts rows={[
          ['Organisation', d.maintainer], ['Basis', parent ? <Link className="text-link" to={'/distributionen/' + parent.id}>{d.base}</Link> : d.base],
          ['Paketverwaltung', <GlossaryText text={d.manager} />], ['Desktop', d.desktop], ['Architektur', d.arch],
          ['Systemanforderungen', d.requirements], ['Dateisysteme', <GlossaryText text={d.filesystem} />],
          ['Init-System', <GlossaryText text={d.init} />], ['Installationsaufwand', d.installEffort],
        ]} />
        {media?.screenshot && <figure className="media-figure">
          <img src={assetUrl(media.screenshot)} alt={media.screenshotLabel || 'Desktop von ' + d.name} loading="lazy" />
          <figcaption>{media.screenshotLabel || 'Desktop von ' + d.name}{media.screenshotSource && <> · <External href={media.screenshotSource}>Bildquelle</External></>}{media.screenshotLicense && <> · {media.screenshotLicense}</>}</figcaption>
        </figure>}
      </div>
      <div className="readable mt-5">
        <h3>Geschichte und Ausrichtung</h3>
        <p><GlossaryText text={d.history} /></p>
        <p><b>Einsatzbereiche</b> {d.useCases.join(' · ')}</p>
        <p><b>Gaming</b> <GlossaryText text={d.gaming} /></p>
        <p><b>Hardware</b> <GlossaryText text={d.hardware} /></p>
      </div>
      <div className="two-columns mt-4">
        {[['Stärken', d.advantages], ['Abwägungen', d.limitations]].map(([label, items]) => <div key={label as string} className="panel detail-list">
          <h3>{label}</h3><ul className="bullet-list">{(items as string[]).map(text => <li key={text}><GlossaryText text={text} /></li>)}</ul>
        </div>)}
      </div>
    </section>
    <section className="content-section" id="installation">
      <div className="section-head"><h2>{d.status === 'Aktiv' ? 'Installation' : 'Historische Installationsmethode'}</h2><Link to="/installation" className="text-link">ISO, USB-Stick und Partitionierung</Link></div>
      <Callout title="Daten sichern und Ziellaufwerk prüfen" warning>
        Sichere wichtige Daten auf einem getrennten Medium und teste die Wiederherstellung. Vergleiche vor dem Schreiben Modell, Seriennummer und Größe des Laufwerks.
      </Callout>
      <ol className="steps">{d.install.map(step => <li key={step.title}>
        <h3>{step.title}</h3><p><GlossaryText text={step.body} /></p>
        {step.caution && <Callout title="Vor der Änderung" warning>{step.caution}</Callout>}
        {step.command && <CodeBlock code={step.command} />}
      </li>)}</ol>
    </section>
    <section className="content-section" id="befehle">
      <div className="section-head"><h2>Befehle für {d.name}</h2><Link to={'/befehle?distro=' + d.id} className="text-link">Gefilterte Befehlsbibliothek</Link></div>
      <div className="stack">{d.commands.map(command => <div key={command.code} className="panel"><p><GlossaryText text={command.info} /></p><CodeBlock code={command.code} /></div>)}</div>
    </section>
    <section className="content-section" id="probleme">
      <div className="section-head"><h2>Häufige Probleme und Lösungen</h2><Link to="/fehlerbehebung" className="text-link">Troubleshooting Center</Link></div>
      <div className="stack">{d.issues.map(issue => <div key={issue.title} className="panel"><h3>{issue.title}</h3><p><GlossaryText text={issue.body} /></p></div>)}</div>
    </section>
    <section className="content-section" id="quellen">
      <h2>Quellen und Überprüfung</h2>
      <p>Redaktioneller Stand {reviewDate}. Maßgeblich sind die Angaben zur jeweiligen Version und Edition auf den Projektseiten.</p>
      <ul className="linked-list">
        {sourceLinks.map(([label, url]) => {
          const audit = sourceAudit[url];
          return <li key={label} className="py-1"><External href={url}>{label}</External>{audit?.code && audit.code >= 200 && audit.code < 400 && !audit.note
            ? <span className="text-sm ml-2" style={{ color: 'var(--soft)' }}>Abruf geprüft</span>
            : <span className="text-sm ml-2" style={{ color: 'var(--soft)' }}>Automatischer Abruf offen{audit?.code ? ' (' + audit.code + ')' : ''}</span>}</li>;
        })}
        {media?.logoSource && <li className="py-1"><External href={media.logoSource}>Logoquelle</External>{media.logoLicense && <span className="text-sm ml-2">{media.logoLicense}</span>}</li>}
      </ul>
    </section>
  </article>;
}
