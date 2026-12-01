import type { Distro } from './distro-types';

export const questions = [
  { key: 'experience', prompt: 'Wie viel Linux-Erfahrung hast du?', options: [['new', 'Ich fange gerade an'], ['some', 'Ich habe Linux schon genutzt'], ['expert', 'Ich richte Linux selbst ein']] },
  { key: 'hardware', prompt: 'Auf welchem Gerät möchtest du Linux nutzen?', options: [['pc', 'Moderner Intel- oder AMD-PC'], ['old', 'Älterer Laptop oder Desktop (64 Bit)'], ['x86', 'Alter PC mit 32-Bit-Prozessor'], ['handheld', 'PC-Gaming-Handheld'], ['pi', 'Raspberry Pi']] },
  { key: 'memory', prompt: 'Wie viel Arbeitsspeicher hat das Gerät?', options: [['low', 'Bis zu 2 GB'], ['medium', '3 bis 7 GB'], ['high', '8 bis 15 GB'], ['large', '16 GB oder mehr'], ['unknown', 'Weiß ich noch nicht']] },
  { key: 'gaming', prompt: 'Wie wichtig ist dir Gaming?', options: [['no', 'Spielt kaum eine Rolle'], ['some', 'Gelegentliches Spielen'], ['yes', 'Steam und Proton sind zentral']] },
  { key: 'school', prompt: 'Nutzt du Linux für Schule, Studium oder Büro?', options: [['yes', 'Ja, für den täglichen Einsatz'], ['no', 'Andere Aufgaben stehen im Vordergrund']] },
  { key: 'code', prompt: 'Welche Rolle spielt Programmieren?', options: [['no', 'Keine besondere'], ['some', 'Ich möchte es lernen'], ['yes', 'Ich brauche aktuelle Werkzeuge und Container']] },
  { key: 'privacy', prompt: 'Welche Anforderungen hast du an Datenschutz und Isolation?', options: [['standard', 'Alltag und eigene Kontrolle'], ['isolated', 'Getrennte Arbeitsumgebungen'], ['live', 'Temporäre Sitzung mit Tor']] },
  { key: 'custom', prompt: 'Wie viel möchtest du selbst anpassen?', options: [['little', 'Ein fertiger, stimmiger Desktop'], ['some', 'Desktop und Programme frei wählen'], ['much', 'Systemaufbau und Komponenten bestimmen']] },
  { key: 'stable', prompt: 'Wie wichtig ist dir langfristige Planbarkeit?', options: [['yes', 'Wartungszeiträume sind wichtig'], ['balanced', 'Ein Kompromiss passt'], ['latest', 'Neue Software ist wichtiger']] },
  { key: 'desktop', prompt: 'Which desktop environment do you prefer?', options: [['any', 'No preference'], ['gnome', 'GNOME'], ['plasma', 'KDE Plasma'], ['cinnamon', 'Cinnamon'], ['xfce', 'Xfce'], ['lxqt', 'LXQt'], ['mate', 'MATE'], ['budgie', 'Budgie']] },
  { key: 'updates', prompt: 'Wie oft möchtest du Systemupdates einspielen?', options: [['fixed', 'Regelmäßig, mit planbaren Versionswechseln'], ['either', 'Ich bin flexibel'], ['rolling', 'Lieber laufende Aktualisierungen']] },
  { key: 'terminal', prompt: 'Wie oft möchtest du das Terminal verwenden?', options: [['no', 'Möglichst selten'], ['some', 'Bei Bedarf'], ['yes', 'Gern auch zur Einrichtung']] },
] as const;
export type FinderAnswers = Record<string, string>;

const lightweight = ['antix', 'puppy-linux', 'tiny-core-linux', 'bodhi-linux', 'alpine-linux', 'lubuntu', 'xubuntu', 'void-linux', 'slackware', 'raspberry-pi-os'];
const daily = ['linux-mint', 'ubuntu', 'zorin-os', 'fedora', 'linux-lite', 'debian', 'kubuntu', 'xubuntu', 'lubuntu', 'mx-linux', 'ubuntu-mate', 'ubuntu-budgie', 'elementary-os', 'opensuse-leap', 'pop-os', 'raspberry-pi-os'];
const gaming = ['bazzite', 'nobara', 'cachyos', 'garuda-linux', 'fedora', 'arch-linux', 'ubuntu', 'pop-os', 'linux-mint', 'manjaro', 'steamos'];
const development = ['fedora', 'ubuntu', 'debian', 'arch-linux', 'opensuse-tumbleweed', 'nixos', 'pop-os', 'endeavouros', 'cachyos', 'bazzite', 'void-linux', 'alpine-linux', 'raspberry-pi-os'];
const sustained = ['debian', 'linux-mint', 'ubuntu', 'linux-lite', 'opensuse-leap', 'rhel', 'rocky-linux', 'almalinux', 'oracle-linux', 'zorin-os', 'linux-mint', 'mx-linux', 'kubuntu'];
const familyPriority = ['linux-mint', 'ubuntu', 'fedora', 'debian', 'lubuntu', 'xubuntu', 'bazzite', 'opensuse-leap', 'raspberry-pi-os', 'antix'];
const priority = (id: string) => {
  const index = familyPriority.indexOf(id);
  return index < 0 ? familyPriority.length : index;
};

export function recommend(distros: Distro[], answers: FinderAnswers) {
  const has = (list: string[], distro: Distro) => list.includes(distro.id);
  const scope = answers.hardware === 'pi' ? ['raspberry-pi-os', 'ubuntu', 'alpine-linux'] :
    answers.hardware === 'x86' ? ['antix', 'puppy-linux', 'tiny-core-linux', 'slackware'] :
    answers.memory === 'low' ? lightweight : undefined;
  return distros.filter(d => d.status === 'Aktiv'
    && (!scope || has(scope, d))
    && (d.id !== 'raspberry-pi-os' || answers.hardware === 'pi')
    && (d.id !== 'steamos' || answers.hardware === 'handheld')
    && (d.id !== 'tails' || answers.privacy === 'live')
    && (d.id !== 'qubes-os' || (answers.privacy === 'isolated' && answers.memory === 'large' && answers.hardware === 'pc'))
    && !['kali-linux', 'blackarch', 'parrot-os'].includes(d.id)
  ).map(d => {
    const reasons: string[] = [];
    let score = 0;
    const add = (matches: boolean, weight: number, text: string) => {
      if (matches) { score += weight; reasons.push(text); }
    };
    add(answers.hardware === 'pi', d.id === 'raspberry-pi-os' ? 15 : 5, d.id === 'raspberry-pi-os' ? 'Vom Raspberry-Pi-Projekt für das Board gepflegt.' : 'Raspberry-Pi-Abbilder für unterstützte Modelle sind verfügbar.');
    add(answers.hardware === 'x86', 8, 'Bietet eine 32-Bit-Variante. Prüfe die genauen CPU-Anforderungen.');
    add(answers.hardware === 'old' && has(lightweight, d), 5, 'Die schlanke Ausrichtung passt zu älteren Rechnern.');
    add(['low', 'medium'].includes(answers.memory) && has(lightweight, d), 6, 'Ein schlanker Desktop oder eine Minimalinstallation lässt mehr RAM für Programme.');
    add(answers.hardware === 'handheld' && has(['bazzite', 'steamos'], d), 12, 'Bietet eine auf unterstützte Gaming-Handhelds abgestimmte Edition.');
    add(answers.gaming !== 'no' && has(gaming, d), answers.gaming === 'yes' ? 7 : 2, d.gaming);
    add(answers.school === 'yes' && has(daily, d), 5, 'Ein vollständiger Desktop eignet sich für Browser, Office-Programme und Lernwerkzeuge.');
    add(answers.code !== 'no' && has(development, d), answers.code === 'yes' ? 5 : 2, 'Die Distribution bietet eine aktive Umgebung für Entwicklungswerkzeuge.');
    add(answers.privacy === 'live' && d.id === 'tails', 30, 'Eine flüchtige Live-Sitzung und Tor sind der Zweck von Tails.');
    add(answers.privacy === 'isolated' && d.id === 'qubes-os', 30, 'Trennt Arbeitsbereiche durch Xen-basierte virtuelle Maschinen. Prüfe die Hardwareliste.');
    add(answers.privacy === 'isolated' && has(['fedora', 'debian', 'ubuntu', 'bazzite'], d), 2, 'Container oder virtuelle Maschinen lassen sich bei geeigneter Hardware einrichten.');
    add(answers.custom === 'much' && has(['arch-linux', 'gentoo', 'void-linux', 'nixos', 'debian', 'artix-linux', 'alpine-linux', 'slackware', 'tiny-core-linux'], d), 7, d.customization);
    add(answers.custom === 'little' && has(daily, d), 3, d.usability);
    const desktop = answers.desktop;
    const desktopName = desktop && questions.find(question => question.key === 'desktop')?.options.find(([id]) => id === desktop)?.[1];
    add(Boolean(desktopName && desktop !== 'any' && d.desktop.toLowerCase().includes(desktopName.toLowerCase())), 8,
      'The distribution profile lists ' + desktopName + ' as a desktop option.');
    add(answers.stable === 'yes' && has(sustained, d), 5, d.stability);
    add(answers.stable === 'latest' && d.rolling, 4, 'Fortlaufende Paketaktualisierung bietet früh Zugriff auf neue Versionen.');
    add(answers.updates === 'rolling' && d.rolling, 6, 'Das Rolling-Release-Modell entspricht deiner Update-Präferenz.');
    add(answers.updates === 'fixed' && !d.rolling, 4, 'Feste Veröffentlichungen erlauben planbare Versionswechsel.');
    add(answers.experience === 'new' && d.difficulty === 'Einsteiger', 6, 'Einstufung als einsteigerfreundlich. ' + d.installEffort);
    add(answers.terminal === 'no' && d.difficulty === 'Einsteiger', 4, 'Alltagsaufgaben lassen sich überwiegend grafisch erledigen.');
    if (d.difficulty === 'Experte' && (answers.experience === 'new' || answers.terminal === 'no') && !scope && d.id !== 'qubes-os') score -= 12;
    return { distro: d, reasons: [...new Set(reasons)].slice(0, 4), score };
  }).sort((a, b) => b.score - a.score
    || priority(a.distro.id) - priority(b.distro.id)
    || a.distro.name.localeCompare(b.distro.name, 'de')).slice(0, 3);
}
