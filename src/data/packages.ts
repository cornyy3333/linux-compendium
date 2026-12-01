import { command, type CommandEntry, type CommandOptions } from './command-types';
import type { Distro } from './distro-types';

type PackageAction = 'installieren' | 'entfernen' | 'suchen' | 'info' | 'aktualisieren' | 'auflisten';
type Manager = {
  id: string;
  name: string;
  sample: string;
  docs: string;
  note: string;
  syntax: Partial<Record<PackageAction, string>>;
};
export const managers: Manager[] = [
  { id: 'apt', name: 'APT', sample: 'git', docs: 'https://manpages.debian.org/stable/apt/apt.8.en.html', note: 'Aktualisiere die Listen mit sudo apt update. Ubuntu liefert Firefox üblicherweise als Snap, Debian Stable bietet firefox-esr an.', syntax: { installieren: 'sudo apt install {paket}', entfernen: 'sudo apt remove {paket}', suchen: 'apt search {paket}', info: 'apt show {paket}', aktualisieren: 'sudo apt upgrade', auflisten: 'apt list --installed' } },
  { id: 'pacman', name: 'Pacman', sample: 'git', docs: 'https://man.archlinux.org/man/pacman.8', note: 'Unter Arch werden Teilupdates nicht unterstützt. Synchronisiere die Paketdatenbank zusammen mit einem vollständigen Upgrade.', syntax: { installieren: 'sudo pacman -S {paket}', entfernen: 'sudo pacman -R {paket}', suchen: 'pacman -Ss {paket}', info: 'pacman -Si {paket}', aktualisieren: 'sudo pacman -Syu', auflisten: 'pacman -Q' } },
  { id: 'dnf', name: 'DNF', sample: 'git', docs: 'https://dnf5.readthedocs.io/en/latest/commands/index.html', note: 'Paketverfügbarkeit hängt von den aktivierten Repositories ab. Fedora verwendet DNF5, bei Enterprise-Systemen kann DNF4 eingesetzt sein.', syntax: { installieren: 'sudo dnf install {paket}', entfernen: 'sudo dnf remove {paket}', suchen: 'dnf search {paket}', info: 'dnf info {paket}', aktualisieren: 'sudo dnf upgrade --refresh', auflisten: 'dnf list --installed' } },
  { id: 'zypper', name: 'Zypper', sample: 'git', docs: 'https://manpages.opensuse.org/Tumbleweed/zypper/zypper.8.en.html', note: 'Für Tumbleweed verwende sudo zypper dup zur Systemaktualisierung. openSUSE verwendet den Firefox-Paketnamen MozillaFirefox.', syntax: { installieren: 'sudo zypper install {paket}', entfernen: 'sudo zypper remove {paket}', suchen: 'zypper search {paket}', info: 'zypper info {paket}', aktualisieren: 'sudo zypper update', auflisten: 'zypper packages --installed-only' } },
  { id: 'portage', name: 'Portage', sample: 'dev-vcs/git', docs: 'https://wiki.gentoo.org/wiki/Portage', note: 'Paketatome enthalten Kategorie und Name. Prüfe USE-Flags, Binärpaket-Verfügbarkeit und die Paketvorschau vor Änderungen.', syntax: { installieren: 'sudo emerge --ask {paket}', entfernen: 'sudo emerge --ask --deselect {paket}', suchen: 'emerge --search {paket}', info: 'emerge --pretend --verbose {paket}', aktualisieren: 'sudo emerge --ask --verbose --update --deep --newuse @world', auflisten: 'qlist -I' } },
  { id: 'apk', name: 'APK', sample: 'git', docs: 'https://docs.alpinelinux.org/user-handbook/0.1a/Working/apk.html', note: 'Auf Alpine werden administrative Befehle häufig über doas oder aus einer Root-Shell ausgeführt. Der community-Index kann je nach Paket erforderlich sein.', syntax: { installieren: 'doas apk add {paket}', entfernen: 'doas apk del {paket}', suchen: 'apk search {paket}', info: 'apk info -a {paket}', aktualisieren: 'doas apk upgrade -U', auflisten: 'apk info' } },
  { id: 'xbps', name: 'XBPS', sample: 'git', docs: 'https://docs.voidlinux.org/xbps/index.html', note: 'XBPS unterscheidet x86_64-/musl-/glibc-Angebote. Aktiviere ausschließlich passende Repositorys.', syntax: { installieren: 'sudo xbps-install -S {paket}', entfernen: 'sudo xbps-remove {paket}', suchen: 'xbps-query -Rs {paket}', info: 'xbps-query -R {paket}', aktualisieren: 'sudo xbps-install -Su', auflisten: 'xbps-query -l' } },
  { id: 'nix', name: 'Nix', sample: 'nixpkgs#git', docs: 'https://nixos.org/manual/nix/stable/command-ref/new-cli/nix3-profile', note: 'Das Beispiel verwendet ein Benutzerprofil und benötigt Nix-Flakes bzw. nix-command. Auf NixOS werden Systempakete gewöhnlich deklarativ in configuration.nix verwaltet und mit nixos-rebuild angewandt.', syntax: { installieren: 'nix profile install {paket}', entfernen: 'nix profile remove {paket}', suchen: 'nix search nixpkgs {paket}', auflisten: 'nix profile list', aktualisieren: 'nix profile upgrade --all' } },
  { id: 'flatpak', name: 'Flatpak', sample: 'org.mozilla.firefox', docs: 'https://docs.flatpak.org/en/latest/using-flatpak.html', note: 'Für install und update muss das jeweilige Repository eingerichtet sein. Flathub ist eine häufig genutzte Quelle. --user begrenzt die Installation auf dieses Konto.', syntax: { installieren: 'flatpak install --user flathub {paket}', entfernen: 'flatpak uninstall --user {paket}', suchen: 'flatpak search {paket}', info: 'flatpak remote-info --user flathub {paket}', aktualisieren: 'flatpak update --user', auflisten: 'flatpak list --user --app' } },
  { id: 'snap', name: 'Snap', sample: 'firefox', docs: 'https://github.com/canonical/snapd', note: 'Snap benötigt snapd. Bei Distributionen, die Snap nicht standardmäßig integrieren, gelten deren Vorgaben für die Einrichtung.', syntax: { installieren: 'sudo snap install {paket}', entfernen: 'sudo snap remove {paket}', suchen: 'snap find {paket}', info: 'snap info {paket}', aktualisieren: 'sudo snap refresh', auflisten: 'snap list' } },
  { id: 'rpm-ostree', name: 'RPM-OSTree', sample: 'git-lfs', docs: 'https://coreos.github.io/rpm-ostree/administrator-handbook/', note: 'Layering erzeugt ein neues Deployment. Die Änderungen werden in der Regel nach einem Neustart aktiv. Für GUI-Anwendungen sind Flatpaks und für Entwicklung Container oft besser geeignet.', syntax: { installieren: 'rpm-ostree install {paket}', entfernen: 'rpm-ostree uninstall {paket}', aktualisieren: 'rpm-ostree upgrade', auflisten: 'rpm-ostree status' } },
  { id: 'pkgtools', name: 'Slackware pkgtools', sample: '/pfad/zum/paket.txz', docs: 'https://docs.slackware.com/slackbook:package_management', note: 'installpkg verwendet ein überprüftes lokales Slackware-Paket. pkgtools löst Abhängigkeiten nicht automatisch auf. slackpkg kann Pakete der offiziellen Spiegel verwalten.', syntax: { installieren: 'sudo installpkg {paket}', entfernen: 'sudo removepkg {paket}', auflisten: 'ls /var/log/packages' } },
  { id: 'transactional', name: 'Transactional Update', sample: 'git', docs: 'https://documentation.suse.com/sle-micro/6.1/html/Micro-transactional-updates/index.html', note: 'Bei Aeon gehören Anwendungen in Flatpak und CLI-Werkzeuge in Distrobox. Änderungen am Basissystem wirken nach einem Neustart.', syntax: { aktualisieren: 'sudo transactional-update dup' } },
  { id: 'eopkg', name: 'eopkg', sample: 'git', docs: 'https://help.getsol.us/docs/user/package-management/basics/', note: 'eopkg verwaltet Solus-Systempakete. Überprüfe geplante Änderungen vor Bestätigung.', syntax: { installieren: 'sudo eopkg install {paket}', entfernen: 'sudo eopkg remove {paket}', suchen: 'eopkg search {paket}', info: 'eopkg info {paket}', aktualisieren: 'sudo eopkg upgrade', auflisten: 'eopkg list-installed' } },
  { id: 'tce', name: 'Tiny Core tce', sample: 'nano', docs: 'http://tinycorelinux.net/book.html', note: 'Tiny Core verwendet .tcz-Erweiterungen. Dauerhafte Verfügbarkeit hängt vom tce-Speicher und der OnBoot-Liste ab.', syntax: { installieren: 'tce-load -wi {paket}.tcz', auflisten: 'tce-status -i' } },
];

export const managerById = new Map(managers.map(manager => [manager.id, manager]));
const actionText: Record<PackageAction, string> = {
  installieren: 'Installiert oder aktiviert das genannte Paket.',
  entfernen: 'Entfernt das ausgewählte Paket oder die Auswahl aus dem Profil.',
  suchen: 'Sucht nach dem Namen in den verfügbaren Paketquellen.',
  info: 'Zeigt Paketdetails für den angegebenen Namen.',
  aktualisieren: 'Aktualisiert vorhandene Pakete oder bereitet ein neues System-Deployment vor.',
  auflisten: 'Listet Pakete, Anwendungen oder bereitgestellte Systemversionen auf.',
};

function optionsFor(manager: Manager, pattern: string, action: PackageAction): CommandOptions {
  const mutates = ['installieren', 'entfernen', 'aktualisieren'].includes(action);
  return {
    root: /^(sudo|doas) /.test(pattern) || (mutates && manager.id === 'rpm-ostree'),
    level: ['pkgtools', 'portage', 'nix', 'rpm-ostree', 'transactional'].includes(manager.id) ? 'Fortgeschritten' : 'Einsteiger',
    prerequisites: manager.name + ' eingerichtet. ' + manager.note,
    source: manager.docs,
    risk: mutates ? 'Prüfe die Transaktionsvorschau, benötigte Abhängigkeiten und die Paketquelle vor dem Bestätigen.' : undefined,
  };
}

const optionText: Record<string, string> = {
  '-S': 'Installieren (Pacman) oder Repositories synchronisieren (XBPS)', '-R': 'Entfernen (Pacman) oder Remote-Repositories nutzen (XBPS)',
  '-Ss': 'In den synchronisierten Arch-Paketquellen suchen', '-Si': 'Paketinformationen aus der lokalen Kopie der Repository-Datenbank',
  '-Syu': 'Repository-Daten synchronisieren und das ganze Arch-System aktualisieren',
  '-Su': 'Repository-Daten synchronisieren und installierte Pakete aktualisieren', '-Q': 'Lokale Paketdatenbank abfragen',
  '-Rs': 'In den XBPS-Repositorys suchen', '-l': 'Installierte Pakete auflisten', '-a': 'Alle verfügbaren Paketdetails',
  '-U': 'Paketindex vor dem Ausführen aktualisieren', '-I': 'Installierte Pakete anzeigen', '-wi': 'Erweiterung herunterladen und dauerhaft laden',
  '-i': 'Geladene Erweiterungen anzeigen', '--installed': 'Installierte Pakete anzeigen', '--installed-only': 'Nur bereits installierte Pakete',
  '--refresh': 'Repository-Metadaten vor der Aktion neu laden', '--ask': 'Vor Änderungen bestätigen lassen',
  '--pretend': 'Geplante Aktionen ohne Änderungen ausgeben', '--verbose': 'Ausführliche Informationen',
  '--deselect': 'Paket aus der ausdrücklich ausgewählten World-Menge entfernen', '--update': 'Auf neuere passende Versionen aktualisieren',
  '--deep': 'Abhängigkeiten rekursiv berücksichtigen', '--newuse': 'Änderungen an USE-Flags berücksichtigen',
  '@world': 'Installierte Zielpakete und Systemsatz', '--all': 'Alle passenden Profil-Einträge', '--user': 'Nur das eigene Benutzerkonto',
  '--app': 'Nur Apps anzeigen', flathub: 'Name des Flatpak-Repositorys', nixpkgs: 'Paketsammlung als Flake-Referenz',
};

function explainParameters(pattern: string, manager: Manager, action: PackageAction): string[] {
  return pattern.split(' ').slice(1).flatMap(token => {
    if (token.includes('{paket}')) {
      const sample = sampleFor(manager, action);
      return [token.replace('{paket}', sample) + ' · ' + (manager.id === 'pkgtools' ? 'Pfad bzw. Name des lokalen Slackware-Pakets' : 'Beispiel für den gesuchten Paketnamen oder die App-ID')];
    }
    return [token + ' · ' + (optionText[token] || actionText[action])];
  });
}

function sampleFor(manager: Manager, action: PackageAction) {
  if (manager.id === 'nix' && action !== 'installieren') return 'git';
  if (manager.id === 'pkgtools' && action === 'entfernen') return 'git';
  return manager.sample;
}

export const packageEntries: (CommandEntry & { packageManager: string })[] = managers.flatMap(manager =>
  (Object.entries(manager.syntax) as [PackageAction, string][]).map(([action, pattern]) => ({
    ...command('Paketverwaltung', pattern.replace('{paket}', sampleFor(manager, action)), actionText[action],
      explainParameters(pattern, manager, action), optionsFor(manager, pattern, action)),
    packageManager: manager.id,
  })),
);

function packageCommand(distro: Distro, code: string, description: string, parameters: string[], profileId = distro.packageProfile) {
  const manager = managerById.get(profileId);
  return {
    ...command('Paketverwaltung', code, description, parameters, {
      root: /^(sudo|doas) /.test(code), support: [distro.id], prerequisites: manager?.note || distro.manager,
      source: manager?.docs || distro.docs, risk: 'Prüfe Quelle und Abhängigkeiten vor dem Installieren.',
    }),
    packageManager: profileId,
  };
}

export function distroPackageEntries(distro: Distro) {
  switch (distro.id) {
    case 'ubuntu': return [packageCommand(distro, 'sudo apt install firefox', 'Installiert unter Ubuntu das Übergangspaket zum Firefox-Snap.', ['install · Paket installieren', 'firefox · Ubuntu-Übergangspaket zum Snap'])];
    case 'debian': return [packageCommand(distro, 'sudo apt install firefox-esr', 'Installiert Firefox ESR aus den Debian-Stable-Paketquellen.', ['install · Paket installieren', 'firefox-esr · Extended Support Release'])];
    case 'linux-mint': return [packageCommand(distro, 'sudo apt install firefox', 'Installiert Firefox aus den Linux-Mint-Paketquellen.', ['install · Paket installieren', 'firefox · Firefox-Webbrowser'])];
    case 'arch-linux': return [packageCommand(distro, 'sudo pacman -S firefox', 'Installiert Firefox aus den Arch-Repositories.', ['-S · Paket aus den konfigurierten Repositories installieren', 'firefox · Firefox-Webbrowser'])];
    case 'fedora': return [packageCommand(distro, 'sudo dnf install firefox', 'Installiert Firefox aus den Fedora-Repositories.', ['install · Paket installieren', 'firefox · Firefox-Webbrowser'])];
    case 'opensuse-leap':
    case 'opensuse-tumbleweed': {
      const firefox = packageCommand(distro, 'sudo zypper install MozillaFirefox', 'Installiert Firefox aus den openSUSE-Paketquellen.', ['install · Paket installieren', 'MozillaFirefox · Name in den openSUSE-Repositories']);
      if (distro.id === 'opensuse-leap') return [firefox];
      const update = packageCommand(distro, 'sudo zypper dup', 'Aktualisiert das gesamte Tumbleweed-System auf den aktuellen Repository-Snapshot.', ['dup · Distributionsupgrade über alle aktivierten Paketquellen']);
      return [firefox, update];
    }
    case 'bazzite':
    case 'steamos':
    case 'opensuse-aeon': return [packageCommand(distro, 'flatpak install --user flathub org.mozilla.firefox', 'Installiert Firefox im Benutzerkonto über das eingerichtete Flathub.', ['install · Installieren', '--user · eigenes Konto', 'flathub · Repository', 'org.mozilla.firefox · App-ID'], 'flatpak')];
    case 'qubes-os': return [
      packageCommand(distro, 'qvm-ls --class TemplateVM', 'Listet in dom0 die Paketvorlagen auf. Aktiviere Aktualisierungen in Qubes Update, für Softwareinstallationen öffne die vorgesehene Vorlage.', ['--class TemplateVM · Auf Vorlagen-VMs beschränken']),
      packageCommand(distro, 'sudo dnf install git', 'Installiert Git innerhalb einer Fedora-TemplateVM. Starte danach die betroffenen App-Qubes neu.', ['install · Installieren', 'git · Paketname']),
      packageCommand(distro, 'sudo apt install git', 'Installiert Git innerhalb einer Debian-TemplateVM. Starte danach die betroffenen App-Qubes neu.', ['install · Installieren', 'git · Paketname']),
    ];
    case 'puppy-linux': return [
      packageCommand(distro, 'cat /etc/DISTRO_SPECS', 'Ermittelt die Puppy-Variante. Öffne anschließend den in dieser Variante vorgesehenen Puppy Package Manager oder APT.', ['/etc/DISTRO_SPECS · Informationen zur Build-Variante']),
      packageCommand(distro, 'apt-cache policy git', 'Prüft bei APT-basierten Puppy-Varianten die verfügbare Git-Version.', ['policy · verfügbare und installierte Version', 'git · Paketname']),
    ];
    case 'tails': return [
      packageCommand(distro, 'apt-cache policy git', 'Zeigt den Eintrag im Paketindex. Verwende für beabsichtigte dauerhafte Zusatzsoftware den Tails-Ablauf mit Persistent Storage und Additional Software.', ['policy · Paketstatus und Quellen', 'git · Paketname']),
    ];
    default: return [];
  }
}

export function packagesFor(distro: Distro) {
  if (distro.status !== 'Aktiv') return [];
  const ids = new Set([distro.packageProfile]);
  if (/flatpak/i.test(distro.manager) || ['ubuntu', 'fedora', 'linux-mint', 'arch-linux', 'debian'].includes(distro.id)) ids.add('flatpak');
  if (/snap\b/i.test(distro.manager) || distro.id === 'ubuntu') ids.add('snap');
  if (['puppy', 'qubes', 'tails'].includes(distro.packageProfile)) return distroPackageEntries(distro);
  if (distro.packageProfile === 'steam-deck') ids.add('flatpak');
  return [
    ...distroPackageEntries(distro),
    ...packageEntries.filter(p => ids.has(p.packageManager) && !(distro.id === 'opensuse-tumbleweed' && p.code === 'sudo zypper update')),
  ];
}

const firefoxByManager: Record<string, string> = {
  apt: 'firefox', pacman: 'firefox', dnf: 'firefox', zypper: 'MozillaFirefox', portage: 'www-client/firefox',
  apk: 'firefox', xbps: 'firefox', nix: 'nixpkgs#firefox', flatpak: 'org.mozilla.firefox', snap: 'firefox',
  'rpm-ostree': 'firefox', eopkg: 'firefox',
};
const gitByManager: Record<string, string> = {
  apt: 'git', pacman: 'git', dnf: 'git', zypper: 'git', apk: 'git', xbps: 'git',
  portage: 'dev-vcs/git', nix: 'nixpkgs#git', 'rpm-ostree': 'git', eopkg: 'git',
};
const origins: [RegExp, PackageAction][] = [
  [/^(?:apt(?:-get)?|dnf|zypper|eopkg) (?:install|in) (.+)$/, 'installieren'],
  [/^pacman -S (.+)$/, 'installieren'], [/^xbps-install (?:-S )?(.+)$/, 'installieren'],
  [/^apk add (.+)$/, 'installieren'], [/^emerge (?:--ask )?(.+)$/, 'installieren'],
  [/^nix profile (?:install|add) (.+)$/, 'installieren'], [/^rpm-ostree install (.+)$/, 'installieren'],
  [/^(?:snap install|flatpak install (?:--user )?flathub) (.+)$/, 'installieren'],
  [/^(?:apt(?:-get)?|dnf|zypper|eopkg) (?:remove|rm) (.+)$/, 'entfernen'],
  [/^pacman -R (.+)$/, 'entfernen'], [/^apk del (.+)$/, 'entfernen'],
  [/^xbps-remove (.+)$/, 'entfernen'], [/^snap remove (.+)$/, 'entfernen'],
  [/^(?:(?:apt|dnf|zypper|eopkg|apk) search|pacman -Ss|xbps-query -Rs|flatpak search|snap find) (.+)$/, 'suchen'],
];
export function translatePackage(input: string, target: string, aptFlavor = 'debian') {
  const manager = managerById.get(target);
  if (!manager) return { error: 'Wähle einen Ziel-Paketmanager.' };
  const normalized = input.trim().replace(/^(sudo|doas)\s+/, '').replace(/[ \t]+/g, ' ');
  const match = origins.map(([pattern, action]) => ({ match: normalized.match(pattern), action })).find(item => item.match);
  if (!match?.match) return { error: 'Gib einen einzelnen unterstützten Installations-, Entfernungs- oder Suchbefehl ein.' };
  const [packageName, ...rest] = match.match[1].split(' ');
  if (rest.length || !/^[a-z0-9][a-z0-9._+/#@-]*$/i.test(packageName) || packageName.includes('..')) {
    return { error: 'Verwende genau einen Paketnamen oder eine App-ID ohne zusätzliche Optionen.' };
  }
  const knownFirefox = Object.values(firefoxByManager).some(n => n.toLowerCase() === packageName.toLowerCase()) || packageName === 'firefox-esr';
  const knownGit = Object.values(gitByManager).includes(packageName);
  const nameMap = knownFirefox ? firefoxByManager : knownGit ? gitByManager : undefined;
  const pattern = manager.syntax[match.action];
  const noSharedName = ['pkgtools', 'portage', 'nix', 'flatpak', 'snap', 'tce'].includes(target);
  if (!pattern || (target === 'pkgtools') || (target === 'portage' && match.action === 'entfernen') || (target === 'nix' && match.action === 'entfernen')) {
    return { error: 'Für diese Aktion gibt es keine direkte Entsprechung. ' + manager.note };
  }
  if (nameMap && !nameMap[target] && match.action !== 'suchen') return { error: 'Für dieses Paket ist im Zielkatalog keine Entsprechung hinterlegt. ' + manager.note };
  if (!nameMap && noSharedName && match.action !== 'suchen') return { error: 'Für dieses Paket ist die Kennung im Zielkatalog nicht hinterlegt. Suche sie zuerst in der offiziellen Paketquelle.' };
  let name = nameMap?.[target] || packageName;
  if (target === 'apt' && knownFirefox && aptFlavor === 'debian') name = 'firefox-esr';
  if ((target === 'nix' || target === 'flatpak' || target === 'portage') && match.action === 'suchen') name = knownFirefox ? 'firefox' : knownGit ? 'git' : packageName;
  return { output: pattern.replace('{paket}', name), note: (nameMap ? '' : 'Paketnamen im Ziel-Repository prüfen. ') + manager.note, source: manager.docs };
}
