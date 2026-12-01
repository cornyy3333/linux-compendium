import {
  House, BookOpen, GraduationCap, CircleHelp, Layers3, CodeXml, HardDriveDownload,
  Monitor, BookA, SquareTerminal, Compass, Columns3, GitFork, Wrench, Gamepad2,
  Bookmark, Info, Route as RouteIcon, History,
} from 'lucide-react';

export const homeLink = { path: '/', title: 'Übersicht', icon: House, summary: 'Startseite des Linux-Handbuchs.' };
export const navigation = [
  { title: 'Lernen', entries: [
    { path: '/grundlagen', title: 'Linux-Grundlagen', icon: BookOpen, summary: 'Linux, Kernel, Open Source und der Einstieg im Vergleich zu Windows und macOS.' },
    { path: '/academy', title: 'Linux Academy', icon: GraduationCap, summary: 'Lektionen, Aufgaben und Quiz für drei Lernstufen.' },
    { path: '/roadmap', title: 'Learning Roadmap', icon: RouteIcon, summary: 'Track a learning path from Linux fundamentals to system administration.' },
    { path: '/quiz', title: 'Wissensquiz', icon: CircleHelp, summary: 'Teste dein Wissen zu Kernel, Shell, Dateisystemen, Administration und mehr.' },
  ] },
  { title: 'Nachschlagen', entries: [
    { path: '/distributionen', title: 'Distributionen', icon: Layers3, summary: '50 Linux-Distributionen mit Profil, Downloads und Installationsanleitung.' },
    { path: '/befehle', title: 'Befehlsbibliothek', icon: CodeXml, summary: 'Terminalbefehle mit Beispielen, Parametern und Filtern.' },
    { path: '/installation', title: 'Installation', icon: HardDriveDownload, summary: 'ISO, Prüfsummen, Rufus, USB, UEFI, Secure Boot, Partitionierung und Dual-Boot.' },
    { path: '/desktops', title: 'Desktopumgebungen', icon: Monitor, summary: 'KDE Plasma, GNOME, XFCE und Window-Manager mit Screenshots und Installationshinweisen.' },
    { path: '/lexikon', title: 'Linux-Lexikon', icon: BookA, summary: 'Fachbegriffe aus Linux, Shell, Netzwerk und Systemverwaltung.' },
  ] },
  { title: 'Werkzeuge', entries: [
    { path: '/terminal', title: 'Terminal Playground', icon: SquareTerminal, summary: 'Simulierte Linux-Shell mit Dateisystem, Aufgaben und Paketverwaltung.' },
    { path: '/finder', title: 'Distribution-Finder', icon: Compass, summary: 'Drei Linux-Empfehlungen für deine Hardware und Vorlieben.' },
    { path: '/vergleich', title: 'Distributionsvergleich', icon: Columns3, summary: 'Bis zu vier Distributionen anhand nachvollziehbarer Kriterien vergleichen.' },
    { path: '/history', title: 'Linux History', icon: History, summary: 'Timeline of Linux, distributions and open source.' },
    { path: '/stammbaum', title: 'Linux-Stammbaum', icon: GitFork, summary: 'Die Herkunft und Beziehungen zwischen 50 Linux-Distributionen.' },
    { path: '/fehlerbehebung', title: 'Fehlerbehebung', icon: Wrench, summary: 'Troubleshooting für WLAN, Audio, Grafik, Start und Paketmanager.' },
    { path: '/gaming', title: 'Linux-Gaming', icon: Gamepad2, summary: 'Steam, Proton, Wine, Vulkan, Treiber und Anti-Cheat.' },
  ] },
];
export const otherLinks = [
  { path: '/sammlung', title: 'My Library', icon: Bookmark, summary: 'Favoriten, zuletzt besuchte Seiten und Lernfortschritt.' },
  { path: '/quellen', title: 'Quellen & Medien', icon: Info, summary: 'Primärquellen, Mediennachweise und Überprüfungsstand.' },
  { path: '/pakete/uebersetzer', title: 'Befehlsübersetzer', icon: CodeXml, summary: 'Paketbefehle zwischen APT, Pacman, DNF und weiteren Paketmanagern übersetzen.' },
];
export const navEntries = [homeLink, ...navigation.flatMap(g => g.entries), ...otherLinks];

export function updateFilter(key: string, value: string, clear?: string) {
  // Browser history updates before React Router renders the new location.
  const next = new URLSearchParams(window.location.search);
  if (clear) next.delete(clear);
  if (value) next.set(key, value);
  else next.delete(key);
  return next;
}
