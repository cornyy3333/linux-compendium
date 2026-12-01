import { assetUrl } from '../asset-url';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Monitor } from 'lucide-react';
import { desktops } from '../data/desktops';
import { CodeBlock, Empty, External, Favorite, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';
import { useDocument } from '../components/useDocument';

function DesktopPage({ desktop }: { desktop: typeof desktops[number] }) {
  const path = '/desktops/' + desktop.id;
  useDocument(desktop.name, path);
  return <article>
    <PageHeading title={desktop.name} description={desktop.summary} trail={[{ text: 'Desktopumgebungen', to: '/desktops' }]}>
      <Favorite path={path} title={desktop.name} />
    </PageHeading>
    <div className="distro-meta"><span className="chip">{desktop.kind}</span></div>
    {desktop.media?.screenshot && <figure className="media-figure readable">
      <img loading="lazy" src={assetUrl(desktop.media.screenshot)} alt={desktop.media.screenshotLabel || desktop.name} />
      <figcaption>{desktop.media.screenshotLabel || desktop.name} · {desktop.media.screenshotSource && <External href={desktop.media.screenshotSource}>Bildquelle</External>} {desktop.media.screenshotLicense}</figcaption>
    </figure>}
    <section className="content-section readable"><h2>Besonderheiten</h2>
      {desktop.details.map(text => <p key={text}><GlossaryText text={text} /></p>)}
    </section>
    <section className="content-section readable"><h2>Installation und Sitzungswahl</h2>
      <p>Prüfe den Paketnamen oder die angebotene Edition für deine Distribution. Installiere zusätzliche Sitzungen am besten zuerst in einer Testumgebung. Am Anmeldebildschirm lässt sich der angebotene Desktop auswählen.</p>
      {desktop.install.map(item => /^(sudo|doas|flatpak|nix)\s/.test(item) ? <CodeBlock key={item} code={item} /> : <p key={item}><GlossaryText text={item} /></p>)}
      <div className="button-row mt-3"><External href={desktop.website}>Projektwebsite</External><External href={desktop.docs}>Projekt-Dokumentation</External></div>
    </section>
  </article>;
}

export default function Desktops() {
  const { id } = useParams();
  const [category, setCategory] = useState('');
  if (id) {
    const desktop = desktops.find(item => item.id === id);
    return desktop ? <DesktopPage desktop={desktop} /> : <Empty title="Desktop nicht gefunden"><Link to="/desktops">Alle Desktopumgebungen</Link></Empty>;
  }
  const kinds = ['', ...new Set(desktops.map(item => item.kind))];
  return <>
    <PageHeading title="Desktopumgebungen" description="Desktopumgebungen, Window-Manager und Wayland-Compositoren mit Screenshots und Installationshinweisen." />
    <div className="two-columns mb-4">
      <div className="panel"><h3>Desktop und Window-Manager</h3><p><GlossaryText text="Eine Desktopumgebung bündelt Fensterverwaltung, Panels, Einstellungen und Programme. Ein Window-Manager ordnet und zeichnet Fensterrahmen. Bei einem minimalistischen Setup ergänzt du die gewünschten Werkzeuge einzeln." /></p></div>
      <div className="panel"><h3>Wayland und X11</h3><p><GlossaryText text="Wayland und X11 sind Protokolle für die Anzeige. Unter Wayland verwaltet der Compositor die Fenster und rendert die Ausgabe. In klassischen X11-Sitzungen übernimmt der X-Server die Anzeige und ein Window-Manager die Fensteranordnung." /></p></div>
    </div>
    <div className="section-nav" aria-label="Desktopumgebungen filtern">
      {kinds.map(item => <button className="chip" type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item || 'Alle Oberflächen'}</button>)}
    </div>
    <div className="cards-grid">{desktops.filter(item => !category || item.kind === category).map(item => <Link key={item.id} className="list-card" to={'/desktops/' + item.id}>
      {item.media?.screenshot ? <img className="aspect-video w-full object-cover" src={assetUrl(item.media.screenshot)} alt="" loading="lazy" /> : <Monitor size={20} color="var(--accent)" />}
      <h3>{item.name}</h3><span className="chip">{item.kind}</span><p>{item.summary}</p>
    </Link>)}</div>
  </>;
}
