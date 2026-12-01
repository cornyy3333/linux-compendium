import { Link } from 'react-router-dom';
import { External, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';

const rows = [
  ['Grundsystem', 'Linux-Kernel mit Programmen aus der jeweiligen Distribution', 'Windows NT mit Microsoft-Systemwerkzeugen', 'Darwin/XNU mit Apple-Systemwerkzeugen'],
  ['Auswahl', 'Viele Distributionen und Desktopumgebungen', 'Editionen und Anpassung innerhalb von Windows', 'macOS für unterstützte Mac-Modelle'],
  ['Software', 'Paketmanager, Flatpak, Webanwendungen oder Herstellerrepositorien', 'Microsoft Store, winget, Hersteller-Installer', 'App Store, Hersteller-Installer, Paketmanager wie Homebrew'],
  ['Hardware', 'Unterstützung hängt vom Gerät, Kernel und Treiber ab', 'Breite PC-Auswahl, Treiber häufig durch die Hersteller', 'Eng auf offiziell unterstützte Apple-Hardware abgestimmt'],
  ['Spiele', 'Native Titel, Steam Proton und andere Laufzeitumgebungen, Grenzen bei Anti-Cheat', 'Viele PC-Spiele mit nativer Unterstützung', 'Native Spiele je nach Plattform und Grafikschnittstelle'],
];
export default function Foundations() {
  return <article>
    <PageHeading title="Linux-Grundlagen" description="Kernel, Distribution und Desktop erklärt. Dazu ein Vergleich für den Einstieg." />
    <section id="was-ist-linux" className="content-section readable">
      <h2>Was ist Linux?</h2>
      <p><GlossaryText text="Linux ist der Kernel, also der Teil des Betriebssystems, der Prozesse ausführt, Speicher verwaltet und über Treiber mit Hardware spricht. Eine Linux-Distribution kombiniert ihn mit Systemwerkzeugen, einem Paketmanager, Softwarequellen und häufig einem Desktop." /></p>
      <p>Linus Torvalds veröffentlichte den ersten Linux-Kernel 1991. Heute wird er gemeinsam von Einzelpersonen, Organisationen und Unternehmen entwickelt. Linux läuft auf Servern, eingebetteten Geräten und Desktop-PCs. Android nutzt ebenfalls einen Linux-Kernel mit einer eigenen Laufzeitumgebung.</p>
      <p><External href="https://docs.kernel.org/">Dokumentation des Linux-Kernels</External></p>
    </section>
    <section id="warum-linux" className="content-section readable">
      <h2>Warum Linux benutzen?</h2>
      <p><GlossaryText text="Viele Distributionen lassen sich kostenfrei ausprobieren. Open Source macht Quellcode zugänglich und ermöglicht Verbesserungen durch die Community. Ein zentraler Paketmanager kann Anwendungen gemeinsam aktualisieren. Verschiedene Desktops und Release-Modelle erlauben eine bewusste Wahl zwischen Bedienkomfort, neuen Funktionen und langer Wartung." /></p>
      <p>Prüfe deine wichtigsten Anforderungen vor dem Wechsel. Manche professionelle Anwendungen, Spiele mit Anti-Cheat oder Geräte mit Spezialtreibern brauchen eine andere Plattform oder eine Alternative. Ein Live-System oder eine virtuelle Maschine bietet einen einfachen Test.</p>
    </section>
    <section id="betriebssysteme" className="content-section">
      <h2>Linux, Windows und macOS</h2>
      <div className="table-wrap mt-3" tabIndex={0} aria-label="Betriebssysteme vergleichen"><table>
        <thead><tr>{['Kriterium', 'Linux', 'Windows', 'macOS'].map(item => <th key={item} scope="col">{item}</th>)}</tr></thead>
        <tbody>{rows.map(([topic, ...columns]) => <tr key={topic}><th scope="row">{topic}</th>{columns.map(c => <td key={c}><GlossaryText text={c} /></td>)}</tr>)}</tbody>
      </table></div>
    </section>
    <section id="anfaenger" className="content-section readable">
      <h2>Linux für Anfänger</h2>
      <ol>
        <li>Überlege, welche Programme und Geräte du brauchst. Der Distribution-Finder berücksichtigt deine Vorlieben und die verfügbare Hardware.</li>
        <li>Starte eine einsteigerfreundliche Distribution in einer virtuellen Maschine oder als Live-System. Teste Netzwerk, Audio und Eingabegeräte.</li>
        <li>Lerne die Paketverwaltung und die wichtigsten Befehle. Im simulierten Terminal kannst du mit Dateien und Ordnern üben.</li>
        <li>Wenn du Linux installieren möchtest, sichere deine Daten und nutze die Anleitung deiner Distribution.</li>
      </ol>
      <div className="button-row mt-4">
        <Link className="button button-secondary" to="/roadmap">Learning Roadmap</Link>
        <Link className="button button-primary" to="/academy">Zur Academy</Link><Link className="button button-secondary" to="/finder">Distribution finden</Link><Link className="button button-secondary" to="/terminal">Terminal lernen</Link>
      </div>
    </section>
  </article>;
}
