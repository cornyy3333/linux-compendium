import { Link } from 'react-router-dom';
import { DistroLogo } from '../components/ui';
import DailyCommand from '../components/DailyCommand';
import { featured } from '../data/featured';

const sections = [
  ['/grundlagen', 'Linux-Grundlagen', 'Kernel, Distributionen und der Vergleich mit Windows und macOS'],
  ['/installation', 'Installation', 'ISO-Dateien prüfen, bootfähige USB-Sticks erstellen und Dual-Boot einrichten'],
  ['/distributionen', 'Distributionsverzeichnis', '50 Profile mit Installationshinweisen und Projektstatus'],
  ['/befehle', 'Befehlsbibliothek', 'Terminalbefehle mit Optionen und Beispielen'],
  ['/academy', 'Linux Academy', 'Lektionen und Übungen in drei Lernstufen'],
  ['/terminal', 'Terminal Playground', 'Shell-Befehle im virtuellen Dateisystem üben'],
  ['/finder', 'Distributionsfinder', 'Nach Einsatzzweck und Erfahrung filtern'],
  ['/vergleich', 'Distributionsvergleich', 'Bis zu vier Profile nebeneinander lesen'],
  ['/quiz', 'Quiz', 'Linux-Kenntnisse prüfen'],
  ['/roadmap', 'Learning Roadmap', 'A self-paced path through ten Linux topics'],
  ['/history', 'Linux History', 'A timeline of Linux and open-source milestones'],
  ['/gaming', 'Gaming', 'Steam, Proton und Grafiktreiber einrichten'],
];

export default function Home() {
  return <div className="home">
    <header className="document-header">
      <h1>Linux Compendium</h1>
      <p>Deutschsprachiges Handbuch für Installation, Systemverwaltung und den Alltag mit Linux.</p>
    </header>

    <dl className="doc-index">
      {sections.map(([path, title, description]) => <div key={path}>
        <dt><Link to={path}>{title}</Link></dt>
        <dd>{description}</dd>
      </div>)}
    </dl>

    <ul className="quick-links" aria-label="Direktlinks">
      <li><Link to="/grundlagen#was-ist-linux">Was ist Linux?</Link></li>
      <li><Link to="/grundlagen#warum-linux">Warum Linux benutzen?</Link></li>
      <li><Link to="/grundlagen#betriebssysteme">Linux, Windows und macOS</Link></li>
      <li><Link to="/terminal#aufgaben">Terminal-Aufgaben</Link></li>
    </ul>

    <DailyCommand />

    <section className="content-section" aria-labelledby="distros">
      <div className="section-head">
        <h2 id="distros">Ausgewählte Distributionen</h2>
        <Link to="/distributionen" className="text-link">Alle 50 Profile</Link>
      </div>
      <ul className="featured-grid">
        {featured.map(distro => <li key={distro.id}>
          <Link to={'/distributionen/' + distro.id} className="featured-entry">
            <DistroLogo distro={distro} size={24} />
            <div><strong>{distro.name}</strong><span>{distro.role}</span></div>
          </Link>
        </li>)}
      </ul>
    </section>
  </div>;
}
