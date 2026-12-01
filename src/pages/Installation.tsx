import { ArrowRight, HardDriveDownload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { distros } from '../data/distros';
import { Callout, CodeBlock, External, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';

const guides = [
  ['iso', 'ISO und Architektur'], ['pruefen', 'Download prüfen'], ['usb', 'USB-Stick vorbereiten'],
  ['boot', 'Vom Medium starten'], ['partitionen', 'Partitionierung und Dual-Boot'], ['start', 'Erster Systemstart'],
];
const writers = [
  ['Rufus', 'Windows', 'Wähle unter Laufwerk deinen USB-Stick und unter Startart das ISO. Verwende die Projektanleitung für ISO- oder DD-Modus und UEFI-Optionen.', 'https://rufus.ie/'],
  ['balenaEtcher', 'Windows, Linux, macOS', 'Öffne Flash from file, prüfe unter Select target den Datenträger und starte Flash. Lass Etcher die Überprüfung abschließen.', 'https://etcher.balena.io/'],
  ['Ventoy', 'Windows, Linux', 'Installiere Ventoy einmal auf dem USB-Stick und kopiere die ISOs danach auf die Datenpartition. Prüfe die Kompatibilität des jeweiligen Abbilds und die Secure-Boot-Dokumentation.', 'https://www.ventoy.net/en/doc_start.html'],
  ['Fedora Media Writer', 'Windows, Linux, macOS', 'Wähle eine Fedora-Edition zum automatischen Download oder ein passendes lokales Image. Prüfe vor dem Schreiben den USB-Stick.', 'https://github.com/FedoraQt/MediaWriter'],
];

export default function Installation() {
  return <article>
    <PageHeading title="Linux installieren" description="Von der offiziellen ISO-Datei über den Start vom USB-Stick bis zu Updates, Treibern und Dual-Boot." />
    <div className="diagram" aria-label="Ablauf der Installation">
      {[['Abbild', 'Edition und Architektur auswählen'], ['Prüfung', 'Prüfsumme und Signatur prüfen'], ['Boot-Medium', 'USB-Stick schreiben und starten'], ['Installation', 'Ziellaufwerk wählen und System einrichten']].map(([title, detail], i) => <div key={title} className="contents">{i > 0 && <ArrowRight size={16} aria-hidden="true" />}<span><strong>{title}</strong>{detail}</span></div>)}
    </div>
    <nav className="section-nav mt-4" aria-label="Installationsschritte">{guides.map(([key, label]) => <a key={key} href={'#' + key} className="chip">{label}</a>)}</nav>
    <section className="content-section readable" id="iso">
      <h2>ISO und Architektur auswählen</h2>
      <p><GlossaryText text="Eine ISO-Datei ist ein Abbild eines optischen Datenträgers, das häufig einen bootfähigen Installer mitbringt. Hybrid-ISOs lassen sich auch auf USB schreiben. Viele ARM-Boards verwenden stattdessen ein komprimiertes IMG mit gerätespezifischer Boot-Firmware." /></p>
      <p><b>x86_64 (amd64)</b> passt zu modernen Intel- und AMD-PCs. <b>ARM64 (aarch64)</b> braucht meist ein Image für das konkrete Gerät, etwa ein Raspberry-Pi-Modell. Verwende den offiziellen Download im Distributionsprofil und prüfe Edition, Architektur und Hardwarefreigaben.</p>
      <CodeBlock code="uname -m" label="Architektur unter Linux anzeigen" />
      <p>Unter Windows zeigt <i>Systeminformationen</i> den Systemtyp an. Unter macOS steht unter <i>Über diesen Mac</i>, ob das Gerät einen Apple-Chip oder Intel-Prozessor hat. Apple Silicon benötigt distributionsspezifische Unterstützung.</p>
    </section>
    <section className="content-section readable" id="pruefen">
      <h2>Prüfsumme und Signatur vergleichen</h2>
      <p><GlossaryText text="Lade die Prüfsumme und gegebenenfalls die Signatur vom Projekt. SHA-256 erkennt übertragungsbedingte Änderungen. Eine verifizierte OpenPGP-Signatur verbindet die Prüfsummenliste mit dem Veröffentlichungs-Schlüssel des Projekts." /></p>
      <CodeBlock code="sha256sum linux.iso" label="Linux · Ausgabe mit der offiziellen SHA-256-Summe vergleichen" />
      <CodeBlock code="Get-FileHash .\linux.iso -Algorithm SHA256" label="Windows PowerShell" />
      <CodeBlock code="shasum -a 256 linux.iso" label="macOS" />
      <p>Die Namen sind Beispiele. Lade den Release-Schlüssel gemäß Projektanleitung. Prüfe den vollständigen Fingerabdruck über eine offizielle Dokumentationsseite und verifiziere die signierte Summendatei vor dem Vergleich.</p>
      <CodeBlock code={'gpg --show-keys --with-fingerprint projekt-release-key.asc\ngpg --import projekt-release-key.asc &&\ngpg --verify SHA256SUMS.sig SHA256SUMS &&\nsha256sum --ignore-missing -c SHA256SUMS'} label="Beispiel für eine getrennte Signatur und eine SHA-256-Liste" />
      <Callout title="Bei einer Abweichung abbrechen" warning>Das konkrete Abbild muss in der Prüfung mit OK erscheinen. Bei falschem Hash, ungültiger Signatur oder unbekanntem Schlüsselfingerabdruck lade die Dateien erneut über das Projekt.</Callout>
    </section>
    <section className="content-section" id="usb">
      <h2>USB-Stick vorbereiten</h2>
      <Callout title="Schreiben löscht Daten auf dem USB-Stick" warning>Ziehe unnötige externe Laufwerke ab. Sichere den Inhalt des Sticks und prüfe im Schreibprogramm Modell, Größe und Anschluss des Ziels.</Callout>
      <div className="two-columns mt-3">{writers.map(([name, platform, steps, url]) => <div key={name} className="panel"><h3>{name}</h3><p>{platform}</p><p>{steps}</p><External href={url}>Offizielle Anleitung</External></div>)}</div>
      <div className="readable mt-5">
        <h3>Boot-Stick unter Linux</h3>
        <p>In GNOME Disks wähle den USB-Stick und nutze „Laufwerksabbild wiederherstellen“. KDE bietet etwa ISO Image Writer an. Vergleiche vor einer Terminalvariante die Laufwerksliste vor und nach dem Einstecken.</p>
        <CodeBlock code="lsblk -d -o NAME,PATH,MODEL,SERIAL,TRAN,SIZE,RM" label="Datenträger identifizieren" />
        <p>Für ein ausdrücklich als hybrid oder roh ausgewiesenes Abbild: Hänge die Partitionen des USB-Sticks aus. Ordne den Eintrag unter <code>/dev/disk/by-id/</code> dem überprüften USB-Laufwerk zu. Wähle das ganze Laufwerk.</p>
        <Callout title="Warnung für dd" warning>Der Wert von <code>of=</code> wird überschrieben. Ersetze den Platzhalter erst nach einem Abgleich von Modell, Seriennummer und Kapazität.</Callout>
        <CodeBlock code="sudo dd if=linux.iso of=/dev/disk/by-id/USB_ID_HIER_EINTRAGEN bs=4M status=progress conv=fsync" label="Beispiel mit Platzhalter für das USB-Ziel" />
      </div>
    </section>
    <section className="content-section readable" id="boot">
      <h2>Firmware, Boot-Menü und Live-System</h2>
      <p><GlossaryText text="UEFI ist der heutige Firmware-Standard. Legacy BIOS startet das System anders. Bei Dual-Boot sollte der Linux-Installer im selben Modus starten wie Windows. Im Boot-Menü des Rechners lässt sich das USB-Medium einmalig auswählen, häufig über F12, F11, Esc oder eine herstellerspezifische Taste." /></p>
      <CodeBlock code="test -d /sys/firmware/efi && echo UEFI" label="UEFI-Modus aus einem Live-Linux erkennen" />
      <p><GlossaryText text="Secure Boot prüft die Signatur von Boot-Komponenten. Ubuntu und Fedora liefern für typische PCs signierte Startkomponenten. Einige Projekte oder Kernelmodule benötigen die Registrierung eines Schlüssels. Andere Installer verlangen deaktiviertes Secure Boot oder dokumentieren einen eigenen Schlüsselpfad. Prüfe das Profil, bevor du Firmware-Einstellungen änderst." /></p>
      <p>Im <b>Live-System</b> kannst du WLAN, Audio, Helligkeit und Grafik testen. Bei einem grafischen Installer folgen Sprache, Zeitzone, Tastatur, Speicherauswahl und Benutzerkonto. Bei einem terminalbasierten Installer folge der Anleitung der Distribution und überprüfe jeden Mountpoint vor der Installation.</p>
    </section>
    <section className="content-section readable" id="partitionen">
      <h2>Partitionierung und Dual-Boot</h2>
      <p><GlossaryText text="GPT ist das übliche Partitionsschema mit UEFI. MBR begegnet dir vor allem bei Legacy-Systemen. Auf UEFI-PCs liegt der Bootloader auf der FAT-formatierten EFI-Systempartition (ESP). Das Root-Dateisystem wird unter / eingehängt. Eine getrennte Home-Partition ist optional." /></p>
      <div className="diagram" aria-label="Beispiel einer GPT-Platte im Dual-Boot">
        <span><strong>EFI</strong>FAT32, gemeinsam genutzter Startbereich</span><span><strong>Windows</strong>NTFS und Wiederherstellung</span><span><strong>Linux /</strong>ext4 oder Btrfs laut Installer</span><span><strong>Swap</strong>Datei, Partition oder zram</span>
      </div>
      <p><GlossaryText text="Swap entlastet bei Speicherdruck. Suspend-to-Disk braucht passende Swap-Größe und Resume-Konfiguration. Viele Distributionen richten heute zram oder eine Swap-Datei automatisch ein." /></p>
      <Callout title="Vor Änderungen an Partitionen" warning>Sichere beide Systeme, lege Wiederherstellungsmedien bereit und halte den BitLocker-Wiederherstellungsschlüssel griffbereit. Vergleiche das Zielgerät anhand von Größe, Modell, Dateisystem und bestehenden Partitionen. Die Option „gesamtes Laufwerk verwenden“ entfernt vorhandene Daten.</Callout>
      <ol>
        <li>Prüfe in Windows den UEFI-Modus und BitLocker. Deaktiviere Schnellstart, wenn Linux Windows-Volumes einbinden soll. Verkleinere Windows-NTFS in der Windows-Datenträgerverwaltung und lasse freien Platz unbelegt.</li>
        <li>Starte den Linux-Installer im UEFI-Modus. Bei „neben Windows installieren“ prüfe vor dem Bestätigen die angezeigte Partitionstabelle. Bei manueller Auswahl verwende freien Platz und die vorhandene ESP als Mountpoint, ohne sie zu formatieren.</li>
        <li>Starte nach der Installation jedes System über das UEFI-Boot-Menü. Prüfe Updates und den Zugriff auf die gesicherten Daten.</li>
      </ol>
      <p><External href="https://ubuntu.com/desktop/docs/en/latest/tutorial/install-ubuntu-desktop/">Ubuntu-Installationshandbuch</External></p>
    </section>
    <section className="content-section readable" id="start">
      <h2>Benutzerkonto und erster Start</h2>
      <p>Lege ein persönliches Konto und ein starkes Passwort an. Bei LUKS-Verschlüsselung sichere die Passphrase getrennt. Entferne das Medium nach Aufforderung und starte das installierte System.</p>
      <p>Installiere zuerst Systemupdates über die bevorzugte Oberfläche oder den Paketmanager deiner Distribution. Grafiktreiber sollten aus dem von deiner Distribution vorgesehenen Repository stammen. Prüfe Audio, Eingabegeräte, Suspend, Boot-Menü und verfügbare Firmware-Updates.</p>
      <Link to="/befehle?kategorie=Paketverwaltung" className="button button-secondary mt-3">Befehle für Systemupdates</Link>
    </section>
    <section className="content-section">
      <div className="section-head"><h2>Installationsanleitungen nach Distribution</h2></div>
      <div className="cards-grid">{distros.filter(d => d.status === 'Aktiv').map(d => <Link key={d.id} className="list-card" to={'/distributionen/' + d.id + '#installation'}>
        <HardDriveDownload size={18} /><h3>{d.name}</h3><p>{d.installEffort}</p>
      </Link>)}</div>
    </section>
  </article>;
}
