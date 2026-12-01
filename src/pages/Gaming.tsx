import { Link, useSearchParams } from 'react-router-dom';
import { distroById, distros } from '../data/distros';
import type { Distro } from '../data/distro-types';
import { topics } from '../data/gaming';
import { Callout, CodeBlock, External, PageHeading } from '../components/ui';
import { GlossaryText } from '../components/GlossaryText';

const flatpakSteam = 'flatpak install --user flathub com.valvesoftware.Steam';
function setup(distro: Distro): { text: string; code?: string; source: string; label: string } {
  if (distro.id === 'steamos' || distro.id === 'bazzite') {
    return { text: 'Öffne das mitgelieferte Steam. Bei einem Handheld starte den Gaming Mode und aktualisiere über die Systemeinstellungen. Desktop-Werkzeuge können über den vorgesehenen Flatpak-Store ergänzt werden.', label: 'Projekt-Dokumentation', source: distro.docs };
  }
  if (['kali-linux', 'blackarch', 'qubes-os', 'tails', 'parrot-os', 'alpine-linux', 'tiny-core-linux', 'puppy-linux', 'raspberry-pi-os', 'arcolinux'].includes(distro.id)) {
    return { text: distro.gaming + ' Verwende für Steam auf unterstützter PC-Hardware beispielsweise Fedora oder Bazzite.', label: 'Projekt-Dokumentation', source: distro.docs };
  }
  if (distro.id === 'nobara') return { text: 'Installiere den über die Projektoberfläche angebotenen Steam-Client und verwende den Nobara-Updater für Grafik- und Systempakete. Prüfe zunächst, ob Steam in deiner Edition bereits installiert ist.', label: 'Nobara-Dokumentation', source: distro.docs };
  if (distro.id === 'fedora') return { text: 'Aktiviere das angebotene Steam-Repository von RPM Fusion in der Softwareverwaltung. Der folgende Befehl setzt das aktivierte Repository und passende Grafiktreiber voraus. Fedora Atomic verwendet bevorzugt Flatpak.', code: 'sudo dnf install steam', label: 'Fedora-Dokumentation zu Drittanbieter-Quellen', source: 'https://docs.fedoraproject.org/en-US/workstation-working-group/third-party-repos/' };
  if (distro.packageProfile === 'pacman') return { text: 'Unter Arch und vielen Ablegern muss das passende Multilib-Repository aktiv sein. Verwende das für deine Distribution dokumentierte Repository, etwa aus deren Omnibus-Installer. Prüfe die GPU-Treiberpakete für 64 und 32 Bit.', code: 'sudo pacman -Syu steam', label: 'Steam im ArchWiki', source: 'https://wiki.archlinux.org/title/Steam' };
  if (distro.id === 'debian') return { text: 'Unter Debian Stable benötigst du auf amd64 i386-Unterstützung und das Repository-Segment contrib. Richte zusätzlich die für deine GPU nötigen Grafikbibliotheken ein.', code: 'sudo dpkg --add-architecture i386\nsudo apt update\nsudo apt install steam-installer', label: 'Debian-Paket steam-installer', source: 'https://packages.debian.org/stable/steam-installer' };
  if (['ubuntu', 'linux-mint', 'zorin-os', 'kubuntu', 'xubuntu', 'lubuntu', 'ubuntu-mate', 'ubuntu-budgie', 'ubuntu-studio', 'linux-lite', 'bodhi-linux'].includes(distro.id)) {
    return { text: 'Auf x86_64 ist der native Steam-Installer in unterstützten Ubuntu-basierten Editionen typischerweise über das Multiverse-Repository verfügbar. Prüfe Grafiktreiber und aktivierte Paketquellen.', code: 'sudo apt install steam-installer', label: 'Ubuntu-Paket steam-installer', source: 'https://packages.ubuntu.com/search?keywords=steam-installer' };
  }
  if (distro.packageProfile === 'zypper') return { text: 'Aktiviere für deine Ausgabe das offizielle Non-OSS-Repository. Stelle die zur GPU passenden 32-Bit-Pakete bereit und suche nach steam, bevor du installierst.', code: 'zypper search -s steam\nsudo zypper install steam', label: 'Steam-Paket bei openSUSE', source: 'https://software.opensuse.org/package/steam' };
  if (distro.id === 'nixos') return { text: 'Setze in /etc/nixos/configuration.nix die Steam-Option und erlaube die Anwendung gemäß NixOS-Handbuch. Übernimm die Konfiguration mit dem gewohnten nixos-rebuild-Ablauf.', code: 'programs.steam.enable = true;', label: 'NixOS Wiki zu Steam', source: 'https://wiki.nixos.org/wiki/Steam' };
  if (distro.id === 'gentoo') return { text: 'Prüfe Multilib-Unterstützung und die Treiber-USE-Flags. Das Gentoo Wiki dokumentiert Steam für das Steam Overlay. Prüfe verfügbare Pakete und halte Veränderungen am World-Set nachvollziehbar.', label: 'Gentoo Wiki zu Steam', source: 'https://wiki.gentoo.org/wiki/Steam' };
  if (distro.id === 'void-linux') return { text: 'Der native Steam-Client braucht die glibc-Variante. Folge den Void-Handbook-Abschnitten zu multilib und nonfree sowie zu 32-Bit-Grafiktreibern.', code: 'xbps-query -Rs steam', label: 'Void Handbook', source: distro.docs };
  if (distro.id === 'opensuse-aeon') return { text: 'Installiere Steam als Flatpak mit Flathub. Verwende Distrobox für optionale Kommandozeilenwerkzeuge und aktualisiere das Basissystem über den vorgesehenen transaktionalen Ablauf.', code: flatpakSteam, label: 'Aeon-Dokumentation', source: distro.docs };
  return { text: distro.gaming + ' Bei kompatibler x86_64-Hardware ist Steam als Flatpak eine Option, sofern deine Edition Flatpak und Flathub unterstützt und beide eingerichtet sind.', code: flatpakSteam, label: 'Steam auf Flathub', source: 'https://flathub.org/apps/com.valvesoftware.Steam' };
}

export default function Gaming() {
  const [params, setParams] = useSearchParams();
  const distro = distroById.get(params.get('d') || 'fedora') || distroById.get('fedora')!;
  const guide = setup(distro);
  return <article>
    <PageHeading title="Linux-Gaming" description="Steam, Proton, Vulkan und Grafiktreiber. Wähle ein System für den passenden Einstieg." />
    <section className="panel readable">
      <h2>Steam einrichten</h2>
      <label className="field my-3">Distribution<select value={distro.id} onChange={event => setParams({ d: event.target.value }, { replace: true })}>
        {distros.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
      </select></label>
      <h3>{distro.name}</h3><p className="mt-2"><GlossaryText text={guide.text} /></p>
      {guide.code && <div className="mt-3"><CodeBlock code={guide.code} label={distro.id === 'nixos' ? 'Nix-Konfiguration' : 'Terminal'} /></div>}
      <div className="button-row mt-3"><External href={guide.source}>{guide.label}</External><Link className="text-link" to={'/distributionen/' + distro.id}>Distributionsprofil</Link></div>
    </section>
    <Callout title="Kompatibilität vor dem Kauf prüfen"><External href="https://www.protondb.com/">ProtonDB</External> sammelt Community-Tests. Valve dokumentiert den <External href="https://www.steamdeck.com/de/verified">Steam-Deck-Kompatibilitätsstatus</External>. Version und Gerät können das Ergebnis verändern.</Callout>
    <nav aria-label="Gaming-Themen" className="section-nav mt-4">{topics.map(topic => <a className="chip" key={topic.id} href={'#' + topic.id}>{topic.title}</a>)}</nav>
    {topics.map(topic => <section className="content-section readable" id={topic.id} key={topic.id}><h2>{topic.title}</h2>
      <p><GlossaryText text={topic.text} /></p><p><External href={topic.url}>Offizielle Dokumentation</External></p>
    </section>)}
  </article>;
}
