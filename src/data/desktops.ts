import { desktopMedia, type Media } from './media'

export interface Desktop {
  id: string
  name: string
  kind: 'Desktopumgebung' | 'Wayland-Compositor' | 'X11-Window-Manager'
  summary: string
  details: string[]
  install: string[]
  website: string
  docs: string
  media?: Media
}

const entries: Omit<Desktop, 'media'>[] = [
  {
    id: 'kde-plasma',
    name: 'KDE Plasma',
    kind: 'Desktopumgebung',
    summary: 'Anpassbarer Qt-Desktop mit Panel, Widgets und leistungsfähiger Fenstersuche.',
    details: [
      'KWin verwaltet Fenster und ist in der Wayland-Sitzung zugleich der Compositor. Dolphin ist der Dateimanager, KRunner startet Programme, findet Dateien und rechnet kleine Ausdrücke aus.',
      'Plasma eignet sich für einen klassischen Desktop mit Startmenü ebenso wie für mehrere Panels, Kacheln und virtuelle Arbeitsflächen. Aktuelle Distributionen bevorzugen Wayland, die Verfügbarkeit einer X11-Sitzung hängt von der Paketierung ab.',
      'Auf Debian installiert das erste Beispiel eine Grundausstattung. Das zweite Beispiel richtet die Plasma-Paketsammlung auf Arch Linux ein. Kubuntu und Fedora KDE Plasma Desktop liefern Plasma bereits ab Werk.',
    ],
    install: ['sudo apt install kde-plasma-desktop', 'sudo pacman -S plasma-meta'],
    website: 'https://kde.org/plasma-desktop/',
    docs: 'https://userbase.kde.org/Plasma',
  },
  {
    id: 'gnome',
    name: 'GNOME',
    kind: 'Desktopumgebung',
    summary: 'Aufgeräumter GTK-Desktop mit Aktivitätenübersicht und dynamischen Arbeitsflächen.',
    details: [
      'Die Super-Taste öffnet die Aktivitätenübersicht. Dort suchst du Anwendungen und wechselst Arbeitsflächen. Mutter stellt das Fenster-Management bereit, Nautilus verwaltet Dateien.',
      'Viele Distributionen liefern GNOME mit Wayland. Erweiterungen verändern die Shell und können nach einem Versionswechsel eine kompatible Aktualisierung benötigen.',
      'Auf Debian enthält gnome-core die zentralen Anwendungen. Auf Arch Linux installiert die Paketgruppe gnome die Desktop-Komponenten. Fedora Workstation und Ubuntu integrieren jeweils eine eigene GNOME-Konfiguration.',
    ],
    install: ['sudo apt install gnome-core', 'sudo pacman -S gnome'],
    website: 'https://www.gnome.org/',
    docs: 'https://help.gnome.org/gnome-help/',
  },
  {
    id: 'xfce',
    name: 'Xfce',
    kind: 'Desktopumgebung',
    summary: 'Modularer GTK-Desktop mit klassischem Bedienkonzept und schmaler Grundausstattung.',
    details: [
      'Xfce kombiniert Panel, Thunar als Dateimanager und Xfwm4 für die Fenster unter X11. Viele Module lassen sich einzeln einsetzen, wodurch auch ältere Rechner übersichtlich bleiben.',
      'Xfce 4.20 führte für viele Komponenten experimentellen Wayland-Support ein. Eine komplette Wayland-Sitzung hängt vom Compositor und dem Distributionspaket ab.',
      'Die Beispiele verwenden Debian und Arch Linux. Xubuntu, Linux Lite und die Xfce-Edition von Linux Mint stellen eigene Voreinstellungen bereit.',
    ],
    install: ['sudo apt install xfce4', 'sudo pacman -S xfce4'],
    website: 'https://www.xfce.org/',
    docs: 'https://docs.xfce.org/',
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon',
    kind: 'Desktopumgebung',
    summary: 'Alltagsdesktop von Linux Mint mit traditionellem Menü, Panel und Applets.',
    details: [
      'Cinnamon entstand aus dem GNOME-3-Umfeld. Die Projekte Muffin und Nemo übernehmen Fenster-Management und Dateiverwaltung.',
      'Der Desktop bietet klassische Bedienmuster und eigene Applets, Desklets und Erweiterungen. Prüfe bei Wayland die Hinweise deiner konkreten Mint- oder Cinnamon-Version.',
      'Linux Mint Cinnamon liefert die am stärksten integrierte Variante. Die Befehle installieren Cinnamon aus den Arch- beziehungsweise Debian-Repositories.',
    ],
    install: ['sudo pacman -S cinnamon', 'sudo apt install cinnamon-desktop-environment'],
    website: 'https://github.com/linuxmint/cinnamon',
    docs: 'https://wiki.archlinux.org/title/Cinnamon',
  },
  {
    id: 'mate',
    name: 'MATE',
    kind: 'Desktopumgebung',
    summary: 'Weiterentwicklung von GNOME 2 mit Menüs, Panels und klassischer Fensterbedienung.',
    details: [
      'Caja verwaltet Dateien, Marco ist der traditionelle Window Manager und Pluma dient als Texteditor. Panels lassen sich verschieben und mit Applets bestücken.',
      'MATE verwendet GTK 3. Die reguläre Sitzung arbeitet je nach Distribution mit X11, während einzelne Bausteine bereits Wayland unterstützen können.',
      'Die Beispiele installieren MATE auf Debian und Arch Linux. Ubuntu MATE liefert abgestimmte Panel-Layouts und die zugehörigen Werkzeuge bereits mit.',
    ],
    install: ['sudo apt install mate-desktop-environment-core', 'sudo pacman -S mate'],
    website: 'https://mate-desktop.org/',
    docs: 'https://wiki.mate-desktop.org/',
  },
  {
    id: 'lxqt',
    name: 'LXQt',
    kind: 'Desktopumgebung',
    summary: 'Ressourcenschonender Desktop auf Qt-Basis mit modularen Komponenten.',
    details: [
      'PCManFM-Qt übernimmt Dateiverwaltung und Desktop-Integration. LXQt setzt für das Fenster-Management einen separaten Window Manager oder Wayland-Compositor ein.',
      'LXQt 2 verwendet Qt 6. Die Unterstützung von Wayland-Sitzungen hängt von den installierten Sitzungsdateien und dem gewählten Compositor ab.',
      'Das Debian-Metapaket und die Arch-Paketgruppe sind hier getrennt aufgeführt. Lubuntu bietet LXQt zusammen mit vorinstallierten Anwendungen und Themes.',
    ],
    install: ['sudo apt install lxqt', 'sudo pacman -S lxqt'],
    website: 'https://lxqt-project.org/',
    docs: 'https://github.com/lxqt/lxqt/wiki',
  },
  {
    id: 'budgie',
    name: 'Budgie',
    kind: 'Desktopumgebung',
    summary: 'Desktop mit klassischer Leiste und Raven-Seitenleiste für Benachrichtigungen.',
    details: [
      'Budgie entstand im Solus-Umfeld und wird von Buddies of Budgie weiterentwickelt. Panel, Applets und Raven bündeln häufig genutzte Funktionen.',
      'Ältere Budgie-10-Versionen verwenden X11. Budgie 10.10 nutzt Wayland und ist auf den Compositor labwc abgestimmt. Die Version deiner Distribution entscheidet, welche Sitzung verfügbar ist.',
      'Installiere auf Arch das Paket budgie-desktop oder nutze die passende Fedora-Budgie-Variante. Ubuntu Budgie und Solus Budgie liefern komplette Editionen.',
    ],
    install: ['sudo pacman -S budgie-desktop', 'sudo dnf install @budgie-desktop-environment'],
    website: 'https://buddiesofbudgie.org/',
    docs: 'https://docs.buddiesofbudgie.org/',
  },
  {
    id: 'cosmic',
    name: 'COSMIC',
    kind: 'Desktopumgebung',
    summary: 'Modularer Wayland-Desktop von System76 mit optionaler automatischer Fensterkachelung.',
    details: [
      'Der neu entwickelte COSMIC-Desktop nutzt Rust und den Wayland-Compositor cosmic-comp. Die frühere COSMIC-Oberfläche von Pop!_OS 22.04 basiert dagegen auf GNOME.',
      'COSMIC lässt sich mit schwebenden oder gekachelten Fenstern bedienen. Arbeitsflächen, Panels und Tastaturkürzel sind in den Systemeinstellungen konfigurierbar.',
      'Pop!_OS 24.04 LTS bringt den Desktop mit. Die Paketgruppe im Beispiel richtet COSMIC auf Arch ein. Für weitere Distributionen gelten die Hinweise des jeweiligen Maintainers.',
    ],
    install: ['sudo pacman -S cosmic'],
    website: 'https://system76.com/cosmic/',
    docs: 'https://github.com/pop-os/cosmic-epoch',
  },
  {
    id: 'pantheon',
    name: 'Pantheon',
    kind: 'Desktopumgebung',
    summary: 'Aufeinander abgestimmter GTK-Desktop von elementary mit Dock und oberem Panel.',
    details: [
      'Wingpanel, das Dock und der Window Manager Gala ergeben eine kompakte Oberfläche. elementary entwickelt dazu einheitlich gestaltete Anwendungen und Richtlinien.',
      'elementary OS 8 bietet neben der klassischen Sitzung eine Wayland-basierte Secure Session an. Die Projektunterlagen führen die jeweils verfügbaren Funktionen auf.',
      'Installiere elementary OS, wenn du die vollständige Pantheon-Integration ausprobieren möchtest. Zusätzliche Sitzungen auf anderen Distributionen setzen deren eigene Pakete und Anleitung voraus.',
    ],
    install: [],
    website: 'https://elementary.io/',
    docs: 'https://docs.elementary.io/develop/',
  },
  {
    id: 'hyprland',
    name: 'Hyprland',
    kind: 'Wayland-Compositor',
    summary: 'Dynamisch kachelnder Wayland-Compositor mit dateibasierter Konfiguration.',
    details: [
      'Hyprland ordnet Fenster automatisch an und unterstützt schwebende Fenster. Tastaturkürzel und Fensterregeln werden in hyprland.conf bearbeitet.',
      'Panel, Launcher, Bildschirmfreigabe und Sperrbildschirm benötigen einzelne Komponenten. Unter Arch installiert das Beispiel Hyprland und das passende Portal für Desktop-Integration.',
      'Verwende die Installationshinweise für deine Distribution. Das Portal, PipeWire und die Grafiktreiber bestimmen zusammen, ob Bildschirmfreigabe und Hardwarebeschleunigung verfügbar sind.',
    ],
    install: ['sudo pacman -S hyprland xdg-desktop-portal-hyprland'],
    website: 'https://hypr.land/',
    docs: 'https://wiki.hypr.land/',
  },
  {
    id: 'sway',
    name: 'Sway',
    kind: 'Wayland-Compositor',
    summary: 'Kachelnder Wayland-Compositor mit einer an i3 angelehnten Konfiguration.',
    details: [
      'Sway verwaltet Fenster und Ausgaben unter Wayland. Mit swaymsg lässt sich sein aktueller Zustand abfragen.',
      'Viele i3-Kürzel und Layout-Regeln lassen sich übernehmen. X11-Anwendungen können über XWayland laufen, wenn die Distribution die Komponente bereitstellt.',
      'Die Beispiele nutzen Fedora und Arch Linux. Für einen kompletten Alltag braucht es eventuell zusätzliche Pakete für Launcher, Statusleiste, Sperren und Portale.',
    ],
    install: ['sudo dnf install sway', 'sudo pacman -S sway'],
    website: 'https://swaywm.org/',
    docs: 'https://github.com/swaywm/sway/wiki',
  },
  {
    id: 'i3',
    name: 'i3',
    kind: 'X11-Window-Manager',
    summary: 'Tastaturorientiertes Fenstermanagement mit manuellen Teilungen, Tabs und Stacks.',
    details: [
      'i3 legt Fenster in einem Containerbaum ab. Du bestimmst, ob neue Fenster horizontal, vertikal, gestapelt oder in Registerkarten angeordnet werden.',
      'Die Konfiguration liegt gewöhnlich unter ~/.config/i3/config. i3-msg erlaubt Abfragen und Steuerung über die IPC-Schnittstelle.',
      'Die Debian- und Fedora-Beispiele installieren i3. Melde dich danach ab und wähle im Display Manager die i3-Sitzung, sofern sie dort eingerichtet ist.',
    ],
    install: ['sudo apt install i3', 'sudo dnf install i3'],
    website: 'https://i3wm.org/',
    docs: 'https://i3wm.org/docs/userguide.html',
  },
  {
    id: 'openbox',
    name: 'Openbox',
    kind: 'X11-Window-Manager',
    summary: 'Schlanker, stapelnder X11-Window-Manager mit XML-Konfiguration.',
    details: [
      'Openbox bietet frei platzierbare Fenster, ein Desktopmenü sowie XML-Dateien für Regeln und Tastaturkürzel. Ein Panel wie tint2 kann zusätzlich installiert werden.',
      'Openbox wurde in älteren LXDE-Sitzungen häufig als Window Manager verwendet. Die kompakte Sitzung ist für Rechner mit geringer Ausstattung interessant.',
      'Das Debian-Paket installiert den Window Manager. Globale Vorlagen liegen unter /etc/xdg/openbox, persönliche Einstellungen unter ~/.config/openbox.',
    ],
    install: ['sudo apt install openbox'],
    website: 'https://openbox.org/',
    docs: 'https://wiki.archlinux.org/title/Openbox',
  },
  {
    id: 'awesomewm',
    name: 'AwesomeWM',
    kind: 'X11-Window-Manager',
    summary: 'Kachelnder Window Manager mit erweiterbarer Konfiguration in Lua.',
    details: [
      'Awesome verwaltet Fenster mit Tags und verschiedenen automatischen Layouts. Widgets und Anpassungen können direkt in Lua formuliert werden.',
      'Die Vorlage rc.lua liegt typischerweise unter /etc/xdg/awesome. Für persönliche Einstellungen legst du sie unter ~/.config/awesome ab. awesome -k prüft eine Konfiguration vor dem erneuten Laden.',
      'Die Paketnamen sind auf Debian und Arch gleich. Passe zuerst ein Tastaturkürzel an und behalte die Standardkonfiguration als Referenz.',
    ],
    install: ['sudo apt install awesome', 'sudo pacman -S awesome'],
    website: 'https://awesomewm.org/',
    docs: 'https://awesomewm.org/doc/api/',
  },
]

export const desktops: Desktop[] = entries.map((desktop) => ({
  ...desktop,
  media: desktopMedia[desktop.id],
}))
