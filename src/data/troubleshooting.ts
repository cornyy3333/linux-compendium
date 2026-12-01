export interface Issue {
  id: string;
  title: string;
  area: string;
  keywords: string;
  cause: string;
  diagnose: { title: string; code?: string; text: string }[];
  fix: string[];
  warning?: string;
  docs: string;
}

export const issues: Issue[] = [
  {
    id: 'wlan', title: 'WLAN funktioniert nicht', area: 'Netzwerk', keywords: 'wifi wireless funk airplane flugmodus netzwerk wlan treiber firmware ssid',
    cause: 'Ein Funkblock, fehlende Firmware oder ein nicht gestarteter Netzwerkdienst kann verhindern, dass der WLAN-Adapter eine Verbindung herstellt.',
    diagnose: [
      { title: 'Funkstatus prüfen', code: 'rfkill list', text: 'Soft blocked weist auf den Software-Flugmodus hin. Hard blocked kann einen Schalter, eine Funktionstaste oder eine Firmware-Einstellung bedeuten.' },
      { title: 'Adapter und Verwaltung prüfen', code: 'ip -brief link\nnmcli device status', text: 'nmcli gilt bei NetworkManager. Fehlt die Schnittstelle ganz, prüfe das Hardwaremodell mit lspci -nn oder lsusb.' },
      { title: 'Fehler beim Laden der Firmware suchen', code: 'journalctl -k -b --grep=firmware', text: 'Auf einem systemd-System zeigt dies Kernelmeldungen des aktuellen Starts. Notiere den fehlenden Dateinamen.' },
    ],
    fix: ['Hebe bei einem Softwareblock den Flugmodus in den Einstellungen auf. Ein Hardwareblock braucht die entsprechende Taste oder Firmware-Einstellung.', 'Installiere fehlende Firmware aus den offiziellen Paketquellen deiner Distribution. Prüfe danach, ob das Gerät erkannt wird und die SSID sichtbar ist.'],
    docs: 'https://networkmanager.dev/docs/api/latest/nmcli.html',
  },
  {
    id: 'audio', title: 'Kein Ton', area: 'Audio', keywords: 'pipewire pulseaudio alsa lautsprecher kopfhoerer mikrofon stumm sound ton',
    cause: 'Ein falscher Ausgabekanal, Stummschaltung, ein falsches Profil oder ein defekter Benutzerdienst kann die Tonwiedergabe stoppen.',
    diagnose: [
      { title: 'Ausgang in PipeWire ansehen', code: 'wpctl status\nwpctl get-volume @DEFAULT_AUDIO_SINK@', text: 'Bei PipeWire mit WirePlumber erkennst du das gewählte Gerät und den Stummstatus.' },
      { title: 'ALSA-Geräte prüfen', code: 'aplay -l', text: 'Fehlt die Soundkarte auch hier, prüfe die Geräteerkennung und den Treiber. aplay gehört meist zu alsa-utils.' },
      { title: 'Benutzerdienste ansehen', code: 'systemctl --user status pipewire wireplumber', text: 'Die Unit-Namen gelten für viele PipeWire-Systeme mit systemd. Nutze bei anderen Setups die jeweilige Audio-Dokumentation.' },
    ],
    fix: ['Wähle in den Soundeinstellungen das richtige Gerät und Profil, etwa Analog Stereo statt eines unbenutzten HDMI-Ausgangs.', 'Melde dich bei einem fehlgeschlagenen Benutzerdienst einmal ab und wieder an. Bei wiederkehrenden Fehlern prüfe das Benutzerjournal und die Paketversionen.'],
    docs: 'https://man.archlinux.org/man/wpctl.1.en',
  },
  {
    id: 'nvidia', title: 'NVIDIA-Treiber wird nicht geladen', area: 'Grafik', keywords: 'nvidia grafik dkms mok secure boot nouveau nvidia-smi gpu',
    cause: 'Kernel und Treibermodul passen möglicherweise nicht zusammen. Secure Boot kann ein unsigniertes Modul blockieren. Bei älteren GPUs ist die Treiberreihe entscheidend.',
    diagnose: [
      { title: 'Grafikgerät und Treiber erkennen', code: 'lspci -nnk | grep -A3 -Ei "VGA|3D|Display"', text: 'Kernel driver in use zeigt, welches Modul tatsächlich aktiv ist.' },
      { title: 'Treiber und Startprüfung ansehen', code: 'nvidia-smi\nmokutil --sb-state', text: 'Die Werkzeuge müssen installiert sein. Prüfe nach einem Kernelupdate im Kernel-Log auf einen Modul- oder Signaturfehler.' },
    ],
    fix: ['Verwende das Treiberpaket, das die Distribution für dein GPU-Modell vorsieht, und starte mit dem passenden Kernel neu.', 'Wenn deine Distribution ein MOK-Verfahren für Secure Boot vorgibt, folge ihrem offiziellen Ablauf. Kontrolliere erneut lspci und nvidia-smi.'],
    docs: 'https://ubuntu.com/server/docs/nvidia-drivers-installation',
  },
  {
    id: 'paketmanager', title: 'Paketmanager schlägt fehl', area: 'Pakete', keywords: 'apt pacman dnf zypper lock sperre mirror repository gpg offline',
    cause: 'Typisch sind ein paralleler Paketmanager, ein veralteter Spiegel, falsche Uhrzeit, volle Datenträger oder ein nicht passender Drittanbieter-Index.',
    diagnose: [
      { title: 'Laufende Programme und freien Platz prüfen', code: 'ps -ef | grep -E "[a]pt|[d]pkg|[d]nf|[p]acman|[z]ypper"\ndf -h / /var', text: 'Softwarecenter und automatische Updates halten Paketdatenbanken oft vorübergehend gesperrt.' },
      { title: 'Uhr und Distribution lesen', code: 'date -Is\ncat /etc/os-release', text: 'Nutze zum Fehler passenden Anleitungen für Release und Paketmanager. Eine falsche Uhr verursacht TLS- und Signaturprobleme.' },
    ],
    fix: ['Warte, bis die laufende Transaktion beendet ist. Wenn die Meldung einen Spiegel nennt, prüfe dessen Erreichbarkeit und den Repository-Namen.', 'Nutze den offiziellen Reparaturablauf des Paketmanagers für eine unterbrochene Transaktion. Lass die Signaturprüfung aktiv.'],
    warning: 'Lösche Sperrdateien erst, wenn du anhand des Distributionshandbuchs festgestellt hast, dass kein laufender Prozess die Paketdatenbank verwendet.',
    docs: 'https://manpages.debian.org/stable/apt/apt.8.en.html',
  },
  {
    id: 'grub', title: 'GRUB wird nicht angezeigt', area: 'Systemstart', keywords: 'bootloader grub uefi bios grub2 menu start boot',
    cause: 'Das Menü kann automatisch verborgen sein. Das UEFI kann außerdem eine andere Startreihenfolge verwenden oder den Eintrag verworfen haben.',
    diagnose: [
      { title: 'Startmodus und Einträge prüfen', code: 'test -d /sys/firmware/efi && echo UEFI\nefibootmgr -v', text: 'efibootmgr benötigt UEFI-Variablen und je nach Rechten eine Root-Shell. Die Ausgabe mit -v liest die Einträge.' },
      { title: 'EFI-Partition ermitteln', code: 'lsblk -f\nfindmnt /boot/efi', text: 'Manche Distributionen hängen die ESP unter /efi oder /boot ein. Prüfe den dokumentierten Mountpoint.' },
    ],
    fix: ['Wenn Linux startet, prüfe im Projekt-Handbuch, wie das Menü angezeigt wird. Verwende für einen einmaligen Start das Firmware-Boot-Menü.', 'Falls der UEFI-Eintrag fehlt, starte ein offizielles Live- oder Rettungsmedium im gleichen Firmware-Modus und folge der Reparaturanleitung deines Projekts.'],
    warning: 'Sichere wichtige Daten und die EFI-Systempartition vor Schreiboperationen. Überprüfe Boot-Modus und Laufwerk im Live-System.',
    docs: 'https://wiki.archlinux.org/title/GRUB',
  },
  {
    id: 'schwarzer-bildschirm', title: 'Schwarzer Bildschirm nach dem Start', area: 'Grafik', keywords: 'black screen wayland monitor display manager gdm sddm xorg tty',
    cause: 'Ein Display-Manager-Fehler, ein unpassender Modus oder ein Grafiktreiberproblem kann den Übergang zur grafischen Sitzung verhindern.',
    diagnose: [
      { title: 'Textkonsole versuchen', text: 'Drücke am Gerät Strg+Alt+F3, um eine TTY zu öffnen. Wenn du dich anmelden kannst, läuft das Basissystem.' },
      { title: 'Grafikdienste auf systemd prüfen', code: 'systemctl status display-manager\njournalctl -b -p warning', text: 'Suche Fehler zur GPU, zum Display-Manager oder zur Benutzersitzung. Prüfe auch, ob eine Systempartition voll ist.' },
    ],
    fix: ['Teste einen anderen Anschluss, ein Kabel oder einen Monitor. Wenn der Fehler nach einem Update auftrat, teste einen bereits vorhandenen älteren Kernel aus dem Boot-Menü.', 'Wenn der Anmeldebildschirm erscheint, probiere die andere angebotene Sitzung für Wayland oder X11. Nutze die Treiberanleitung deiner Distribution.'],
    docs: 'https://wiki.archlinux.org/title/General_troubleshooting',
  },
  {
    id: 'anwendungen', title: 'Programm startet nicht', area: 'Desktop', keywords: 'anwendung app flatpak crash absturz segfault shared library missing',
    cause: 'Möglich sind fehlende Bibliotheken, eine inkompatible Benutzerkonfiguration oder eine nicht mehr passende Flatpak-Laufzeit.',
    diagnose: [
      { title: 'Aufruf im Terminal wiederholen', code: 'command -v firefox\nfirefox --version', text: 'Ersetze firefox durch den tatsächlichen Programmaufruf. Starte das Programm aus dem Terminal und lies die konkrete Fehlermeldung.' },
      { title: 'Anwendungsquelle bei Flatpak prüfen', code: 'flatpak list --app\nflatpak info org.mozilla.firefox', text: 'Ersetze die App-ID. Prüfe Installation, Laufzeit und Ursprung.' },
    ],
    fix: ['Aktualisiere Programm und zugehörige Laufzeit aus derselben Paketquelle. Ein frisches Testprofil kann zeigen, ob eine persönliche Konfiguration beteiligt ist.', 'Sichere Einstellungen vor Änderungen. Dokumentiere Paketversion, Desktop-Sitzung und Fehlermeldung für einen Fehlerbericht.'],
    docs: 'https://docs.flatpak.org/en/latest/using-flatpak.html',
  },
  {
    id: 'steam', title: 'Steam startet nicht', area: 'Gaming', keywords: 'steam proton vulkan gamescope 32-bit libgl dxvk steamdeck',
    cause: 'Häufig fehlen zur Host-GPU passende 32-Bit-Treiber oder die Flatpak-Grafiklaufzeit ist nach einem Treiberwechsel noch veraltet.',
    diagnose: [
      { title: 'Grafik- und Vulkan-Treiber ansehen', code: 'lspci -nnk | grep -A3 -Ei "VGA|3D"\nvulkaninfo --summary', text: 'vulkaninfo ist Teil der Vulkan-Tools. Prüfe, welche GPU und welcher Treiber erkannt werden.' },
      { title: 'Startmeldung erfassen', code: 'steam', text: 'Für die Flatpak-Installation nutze stattdessen flatpak run com.valvesoftware.Steam.' },
    ],
    fix: ['Installiere bei nativer Steam-Installation die passenden 32-Bit-Grafikbibliotheken gemäß Distributionsanleitung.', 'Bei Flatpak aktualisiere die Laufzeiten und prüfe den Zugriff auf zusätzliche Spielelaufwerke. Behalte vorhandene Bibliotheken und Spielstände bei Reparaturen im Blick.'],
    docs: 'https://github.com/ValveSoftware/steam-for-linux',
  },
  {
    id: 'windows-boot', title: 'Windows fehlt im Boot-Menü', area: 'Systemstart', keywords: 'dual boot windows os-prober esp uefi boot manager bootmanager',
    cause: 'Der Linux-Installer kann im anderen Firmware-Modus gestartet sein. Windows kann weiter im UEFI-Boot-Menü stehen, während GRUB es nicht automatisch einträgt.',
    diagnose: [
      { title: 'Firmware-Einträge und Partitionen ansehen', code: 'efibootmgr -v\nlsblk -o NAME,SIZE,FSTYPE,PARTLABEL,MOUNTPOINTS', text: 'Suche Windows Boot Manager und die EFI-Partition. Der Linux-Startmodus lässt sich unter /sys/firmware/efi prüfen.' },
      { title: 'Firmware-Boot-Menü öffnen', text: 'Nutze die herstellerspezifische Boot-Taste und versuche, Windows direkt zu starten.' },
    ],
    fix: ['Für einen intakten Windows-Eintrag kannst du das Firmware-Menü verwenden. Wenn GRUB Windows anzeigen soll, folge der Anleitung deiner Distribution zur Betriebssystemerkennung.', 'Fehlt der Windows-Eintrag auch in der Firmware, nutze die offizielle Windows-Starthilfe vom Wiederherstellungsmedium.'],
    warning: 'Sichere wichtige Daten und halte den BitLocker-Wiederherstellungsschlüssel bereit, bevor du Bootloader oder EFI-Einträge anpasst.',
    docs: 'https://ubuntu.com/desktop/docs/en/latest/tutorial/install-ubuntu-desktop/',
  },
  {
    id: 'systemstart', title: 'Linux startet nicht', area: 'Systemstart', keywords: 'initramfs emergency mode rescue kernel panic system startet boot',
    cause: 'Ein nicht erreichbares Root-Dateisystem, ein fehlendes Modul oder ein Konfigurationsfehler kann den Start unterbrechen.',
    diagnose: [
      { title: 'Fehler und letzten funktionierenden Start notieren', text: 'Fotografiere die genaue Meldung. Teste den früheren Kernel, wenn er im Boot-Menü verfügbar ist.' },
      { title: 'Laufwerke und Startjournal prüfen', code: 'lsblk -f\njournalctl --list-boots', text: 'Im Rettungssystem zeigt lsblk erkannte Datenträger. journalctl listet nur Journale aus dem aktuell zugänglichen Speicher.' },
    ],
    fix: ['Vergleiche die angezeigte UUID mit fstab und dem Boot-Eintrag. Erstelle bei Fehlern zuerst eine Datensicherung aus dem Rettungssystem.', 'Nutze die Reparaturanleitung für dein Dateisystem, die Verschlüsselung und den Bootloader. Für Hinweise auf einen Hardwaredefekt gilt die Datensicherung als erster Schritt.'],
    warning: 'Dateisystemreparatur, Bootloader-Neuinstallation und Änderungen an fstab schreiben Systemdaten. Sichere sie und prüfe die Partition eindeutig.',
    docs: 'https://wiki.archlinux.org/title/General_troubleshooting',
  },
  {
    id: 'speicher', title: 'Festplatte oder Inodes voll', area: 'Speicher', keywords: 'kein speicher df du no space voll inode btrfs snapshot platz',
    cause: 'Logs, Snapshots, Downloads oder viele kleine Dateien verbrauchen Speicherblöcke bzw. Inodes. Die häufigsten Ursachen unterscheiden sich je nach Dateisystem.',
    diagnose: [
      { title: 'Füllstand pro Dateisystem prüfen', code: 'df -hT\ndf -i', text: 'Suche hohe Belegung bei Speicher und Inodes. Ein zu 100 Prozent belegter Inode-Pool verhindert neue Dateien.' },
      { title: 'Größte Ordner suchen', code: 'du -x -h --max-depth=1 ~ | sort -h', text: 'Die Suche bleibt innerhalb des aktuellen Home-Dateisystems. Für Snapshots nutze die Werkzeuge des Dateisystems.' },
    ],
    fix: ['Sichere und entferne überflüssige persönliche Dateien kontrolliert. Prüfe die Aufbewahrungsregeln von Logs, Paket-Cache und Snapshots anhand der Projektanleitung.', 'Bei weiterem Platzmangel finde heraus, welche Prozesse große gelöschte Dateien noch offen halten oder welche Mountpoints separat voll sind.'],
    docs: 'https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html',
  },
  {
    id: 'berechtigungen', title: 'Berechtigung verweigert', area: 'Berechtigungen', keywords: 'permission denied zugriff chmod chown user owner gruppen acl selinux',
    cause: 'Dateimodus, Eigentümer, Gruppenmitgliedschaft, Pfadrechte, Mount-Flags oder eine Sicherheitsrichtlinie können den Zugriff verhindern.',
    diagnose: [
      { title: 'Konto und Pfadrechte prüfen', code: 'id\nnamei -l /pfad/zur/datei', text: 'Jedes Elternverzeichnis braucht Suchrechte für dein Konto. Ersetze den Beispielpfad.' },
      { title: 'Mount-Optionen und ACL prüfen', code: 'findmnt -T /pfad/zur/datei\ngetfacl /pfad/zur/datei', text: 'Suche ro oder noexec und prüfe zusätzliche ACLs. getfacl muss installiert sein.' },
    ],
    fix: ['Korrigiere das engste betroffene Recht oder wähle ein passendes Zielverzeichnis. Prüfe, welches Konto den Prozess ausführt.', 'Bei SELinux oder AppArmor untersuche den passenden Logeintrag und die Dokumentation zum Dienst, bevor du eine Richtlinie änderst.'],
    docs: 'https://www.gnu.org/software/coreutils/manual/html_node/Mode-Structure.html',
  },
  {
    id: 'dns', title: 'Netzwerk verbunden, Webseiten öffnen nicht', area: 'Netzwerk', keywords: 'dns resolver internet kein nameserver routing gateway',
    cause: 'Namensauflösung, Standardroute oder ein Anmeldeportal können die Verbindung blockieren, obwohl das Gerät eine IP-Adresse zeigt.',
    diagnose: [
      { title: 'Route und Namensauflösung prüfen', code: 'ip route show default\ngetent hosts kernel.org', text: 'Eine fehlende Standardroute betrifft ausgehenden Verkehr. Ein leerer Resolver-Treffer weist auf DNS oder eine Richtlinie hin.' },
      { title: 'Resolver-Status ansehen', code: 'resolvectl status', text: 'Das Programm gehört zu systemd-resolved. Bei anderen Setups zeigt der zuständige Netzwerkdienst die konfigurierte DNS-Quelle.' },
    ],
    fix: ['Prüfe ein Anmeldeportal und ob andere Geräte am selben Netz funktionieren.', 'Prüfe DHCP und DNS in der Netzwerkoberfläche. Dokumentiere den Ausgangszustand, bevor du eigene Resolver-Adressen einträgst.'],
    docs: 'https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html',
  },
  {
    id: 'suspend', title: 'Aufwachen aus Suspend scheitert', area: 'Hardware', keywords: 'hibernate suspend standby deckel laptop sleep schlafen akku s2idle',
    cause: 'Firmware, Grafiktreiber oder ein USB-Gerät können das Aufwachen stören. S2idle und Deep Sleep verhalten sich von Gerät zu Gerät unterschiedlich.',
    diagnose: [
      { title: 'Unterstützte Modi lesen', code: 'cat /sys/power/mem_sleep', text: 'Der eingeklammerte Wert zeigt den aktuell ausgewählten Modus.' },
      { title: 'Journal des vorherigen Starts ansehen', code: 'journalctl -b -1 -k | tail -n 80', text: 'Vorausgesetzt, das Kernel-Journal des vorherigen Starts wurde aufbewahrt.' },
    ],
    fix: ['Teste mit aktueller Firmware und Kernel sowie ohne externe USB-Geräte. Halte fest, welcher Anschluss oder welche Einstellung den Unterschied macht.', 'Prüfe für das genaue Gerätemodell die Projekt-Dokumentation zu Suspend und Hibernation. Sichere offene Dokumente vor jedem Test.'],
    docs: 'https://docs.kernel.org/admin-guide/pm/sleep-states.html',
  },
];
