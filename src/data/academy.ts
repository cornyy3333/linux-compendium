export interface Question {
  prompt: string
  options: string[]
  answer: number
  feedback: string
}

export interface Lesson {
  id: string
  title: string
  level: 'Anfänger' | 'Fortgeschritten' | 'Experten'
  description: string
  sections: { title: string; text: string; code?: string }[]
  task: { title: string; text: string; expected: string }
  quiz: Question[]
  sources: { name: string; url: string }[]
}

const coreutils = { name: 'GNU Coreutils-Quellcode', url: 'https://github.com/coreutils/coreutils' }
const bash = { name: 'GNU Bash-Referenz bei Debian', url: 'https://manpages.debian.org/stable/bash/bash.1.en.html' }
const kernelDocs = { name: 'Linux-Kernel-Dokumentation', url: 'https://docs.kernel.org/' }
const debian = { name: 'Debian-Referenz', url: 'https://www.debian.org/doc/manuals/debian-reference/' }

export const lessons: Lesson[] = [
  {
    id: 'was-ist-linux',
    title: 'Was ist Linux?',
    level: 'Anfänger',
    description: 'Ordne Kernel, Benutzerprogramme und Desktop ein und lies die Angaben deines Systems aus.',
    sections: [
      { title: 'Linux und dein Betriebssystem', text: 'Linux ist der Kern vieler Betriebssysteme. Er arbeitet mit der Hardware zusammen und stellt Programmen Schnittstellen für Dateien, Netzwerke und Speicher zur Verfügung. Eine vollständig eingerichtete Distribution ergänzt ihn unter anderem um Werkzeuge, Bibliotheken und bei Bedarf einen Desktop.' },
      { title: 'Wo du Linux findest', text: 'Desktop-Rechner, Server, Router und Einplatinenrechner verwenden Linux mit unterschiedlichen Zusammenstellungen. Ein Server läuft oft ohne grafische Sitzung. Android nutzt ebenfalls einen Linux-Kernel und bringt einen eigenen Systemaufbau und eigene Anwendungsschnittstellen mit.' },
      { title: 'Zwei Angaben zu deinem Rechner', text: 'uname -r meldet die Version des laufenden Kernels. Die Datei /etc/os-release beschreibt auf vielen Distributionen das installierte Betriebssystem. Ihr Feld PRETTY_NAME ist für einen lesbaren Anzeigenamen gedacht.', code: 'uname -r\ncat /etc/os-release' },
    ],
    task: {
      title: 'Erstelle einen kleinen Systemsteckbrief',
      text: 'Öffne ein lokales Terminal oder verwende die Angaben einer physischen oder virtuellen Linux-Testumgebung. Lies mit den beiden Befehlen oben die Kernelversion und den Namen der Distribution aus. Ordne beide Werte zu.',
      expected: 'Der erste Wert ist die Kernelversion. PRETTY_NAME in der zweiten Ausgabe nennt die Distribution und häufig ihren Release.',
    },
    quiz: [
      { prompt: 'Welcher Teil organisiert Speicher und Hardwarezugriffe für Programme?', options: ['Der Desktop', 'Der Kernel', 'Das Paketarchiv'], answer: 1, feedback: 'Der Kernel vermittelt zwischen Programmen und Hardware und verwaltet Systemressourcen.' },
      { prompt: 'Welche Angabe erhältst du mit uname -r?', options: ['Den Namen der Desktopumgebung', 'Die Größe der Festplatte', 'Die Release-Kennung des laufenden Kernels'], answer: 2, feedback: 'Die Option -r steht bei uname für die Kernel-Release-Kennung.' },
      { prompt: 'Welche Datei liefert auf vielen Distributionen den Namen des Betriebssystems?', options: ['/etc/os-release', '/etc/hosts', '/proc/meminfo'], answer: 0, feedback: '/etc/os-release enthält Angaben zur Identität und Version des Systems.' },
    ],
    sources: [kernelDocs, { name: 'GNU uname-Referenz bei Debian', url: 'https://manpages.debian.org/stable/coreutils/uname.1.en.html' }, { name: 'systemd-Handbuch zu os-release', url: 'https://www.freedesktop.org/software/systemd/man/latest/os-release.html' }],
  },
  {
    id: 'kernel',
    title: 'Was ist ein Kernel?',
    level: 'Anfänger',
    description: 'Entdecke, wie Linux Programme ausführt, Arbeitsspeicher zuteilt und Geräte einbindet.',
    sections: [
      { title: 'Prozesse und Speicher', text: 'Beim Öffnen einer Anwendung startet das System einen oder mehrere Prozesse. Der Kernel verteilt Rechenzeit auf ausführbare Threads und verwaltet den virtuellen Speicher. Ein Prozess arbeitet dabei mit eigenen virtuellen Adressen.' },
      { title: 'Wie Anwendungen auf Systemfunktionen zugreifen', text: 'Eine Anwendung fordert mit einem Systemaufruf beispielsweise das Öffnen einer Datei an. Der Kernel prüft unter anderem die Zugriffsrechte und übergibt ein Ergebnis an das Programm. Das geschieht oft über eine Bibliotheksfunktion.' },
      { title: 'Treiber und Module', text: 'Ein Treiber bindet ein Gerät oder eine Gerätekategorie ein. Je nach Kernel-Konfiguration ist er eingebaut oder wird als Modul geladen. Auf Systemen mit kmod listet lsmod die aktuell geladenen Module.', code: 'uname -r\nlsmod' },
    ],
    task: { title: 'Kernelversion und Module ansehen', text: 'Führe uname -r aus. Falls lsmod verfügbar ist, sieh dir zusätzlich die ersten Zeilen seiner Tabelle an und identifiziere die Spalte mit den Modulnamen.', expected: 'uname -r liefert eine Versionskennung. In der Tabelle von lsmod stehen die Namen unter Module. Die Liste variiert je nach System.' },
    quiz: [
      { prompt: 'Wie fordert ein Programm einen vom Kernel angebotenen Dienst an?', options: ['Über einen Systemaufruf', 'Über seinen Fenstertitel', 'Über den Paketnamen'], answer: 0, feedback: 'Systemaufrufe bilden die definierte Schnittstelle zu Kerneldiensten.' },
      { prompt: 'Welche Aufgabe kann ein Kernelmodul übernehmen?', options: ['Das Design eines Terminals ändern', 'Die Quizfragen laden', 'Einen Gerätetreiber bereitstellen'], answer: 2, feedback: 'Ein Modul kann einen Treiber oder beispielsweise Unterstützung für ein Dateisystem bereitstellen.' },
      { prompt: 'Was zeigt lsmod?', options: ['Alle auf dem Datenträger installierten Programme', 'Aktuell geladene Kernelmodule', 'Alle laufenden Desktopfenster'], answer: 1, feedback: 'lsmod zeigt geladene Module. Eingebaute Treiber und verfügbare, aber ungeladene Module stehen außerhalb dieser Tabelle.' },
    ],
    sources: [kernelDocs, { name: 'kmod-Projekt', url: 'https://github.com/kmod-project/kmod' }],
  },
  {
    id: 'distribution',
    title: 'Was ist eine Distribution?',
    level: 'Anfänger',
    description: 'Vergleiche, wie Linux-Systeme Software auswählen, veröffentlichen und aktuell halten.',
    sections: [
      { title: 'Eine gemeinsame Grundlage, unterschiedliche Entscheidungen', text: 'Eine Distribution bündelt den Kernel, Bibliotheken, Werkzeuge und Paketquellen. Das Projekt entscheidet über Standardsoftware und Regeln für Updates. Zwei Distributionen können dieselbe Desktopumgebung nutzen und sich trotzdem bei Paketnamen, Treibern und Wartungszeiten unterscheiden.' },
      { title: 'Feste Versionen und Rolling Release', text: 'Bei festen Versionen erhalten einzelne Releases über definierte Zeiträume Updates. Sicherheitskorrekturen können in die vorhandene Paketversion zurückportiert werden. Bei Rolling Releases wird das installierte System kontinuierlich über Paketupdates weiterentwickelt.' },
      { title: 'Editionen und Ableger', text: 'Eine Edition kann für einen Desktop oder Server bestimmt sein und dieselbe Paketbasis teilen. Ein Ableger übernimmt Komponenten eines anderen Projekts und ergänzt eigene Entscheidungen. Für einen Wechsel zählen die Zielhardware, der Installationsweg, die Dokumentation und die Wartung.' },
    ],
    task: { title: 'Zwei Veröffentlichungsmodelle vergleichen', text: 'Öffne die Seiten zu Debian und Arch Linux. Notiere für beide Projekte das Modell, über das das installierte System Updates erhält.', expected: 'Debian veröffentlicht unter anderem versionierte Stable-Releases mit einem Wartungszeitraum. Arch Linux pflegt ein Rolling Release.' },
    quiz: [
      { prompt: 'Welche Aussage passt zu einem Rolling Release?', options: ['Updates werden nur mit Neuinstallation geliefert.', 'Nur der Desktop erhält Änderungen.', 'Das installierte System wird laufend über Updates weiterentwickelt.'], answer: 2, feedback: 'Ein Rolling Release liefert aktualisierte Komponenten laufend über seine Paketquellen.' },
      { prompt: 'Was entscheidet ein Distributionsprojekt typischerweise?', options: ['Die Physik des Prozessors', 'Paketquellen, Standardkonfiguration und Update-Regeln', 'Die Festplattenkapazität des Rechners'], answer: 1, feedback: 'Diese Entscheidungen bestimmen maßgeblich, wie Installation und Wartung funktionieren.' },
      { prompt: 'Welche Aussage trifft auf zwei Linux-Distributionen mit KDE Plasma zu?', options: ['Sie können unterschiedliche Paketmanager verwenden.', 'Sie verwenden zwangsläufig denselben Paketmanager.', 'Sie veröffentlichen stets dieselben Kernelversionen.'], answer: 0, feedback: 'Die Desktopumgebung und die Paketverwaltung sind unterschiedliche Bestandteile des Systems.' },
    ],
    sources: [{ name: 'Debian-Veröffentlichungen', url: 'https://www.debian.org/releases/' }, { name: 'ArchWiki über Arch Linux', url: 'https://wiki.archlinux.org/title/Arch_Linux' }],
  },
  {
    id: 'open-source',
    title: 'Was ist Open Source?',
    level: 'Anfänger',
    description: 'Lies Projektlizenzen und unterscheide Quellcode, Beiträge und Weitergabe.',
    sections: [
      { title: 'Erlaubnisse stehen in der Lizenz', text: 'Eine Open-Source-Lizenz erlaubt im Rahmen ihrer Bedingungen die Nutzung, Untersuchung, Änderung und Weitergabe von Software. Quellcode ist die lesbare Form, in der Entwicklerinnen und Entwickler das Programm bearbeiten.' },
      { title: 'Wie Beiträge entstehen', text: 'Projekte sammeln Ideen und Fehlerberichte in einem Issue-Tracker. Änderungen werden oft als Patch oder Pull Request vorgeschlagen und vor der Übernahme besprochen. Die Datei CONTRIBUTING erklärt in vielen Projekten Tests, Formate und Kommunikationsregeln.' },
      { title: 'Beispiel Linux-Kernel', text: 'Der Linux-Kernel steht insgesamt unter GPL-2.0-only mit einer ausdrücklich erläuterten Ausnahme für normale Systemaufrufe. Einzelne Dateien können weitere kompatible Lizenzoptionen angeben. SPDX-Kennungen machen solche Lizenzangaben maschinenlesbar.' },
    ],
    task: { title: 'Finde die Lizenzangabe', text: 'Besuche im verlinkten Linux-Kernel-Projekt die Datei COPYING oder die Seite zu den Lizenzregeln. Suche nach der Kennung für die Projektlizenz.', expected: 'Die Regeln nennen GPL-2.0-only und erläutern den Linux-Syscall-Note-Ausnahmetext.' },
    quiz: [
      { prompt: 'Wo erfährst du, unter welchen Bedingungen du ein Programm weitergeben darfst?', options: ['In der Lizenzdatei', 'In der Dateigröße des Downloads', 'In der Bildschirmauflösung des Projekts'], answer: 0, feedback: 'Die Lizenz beschreibt die Rechte und Bedingungen für Nutzung und Weitergabe.' },
      { prompt: 'Wofür stehen SPDX-Kennungen in vielen Quellcodedateien?', options: ['Für die bevorzugte Sprache des Projekts', 'Für standardisierte Angaben zur Lizenz', 'Für die Ausgabe des Programms'], answer: 1, feedback: 'SPDX-Kennungen schreiben Lizenzbezeichnungen in einer standardisierten Form.' },
      { prompt: 'Welche Datei beschreibt häufig, wie du einen Beitrag einreichst?', options: ['/etc/passwd', 'Makefile.lock', 'CONTRIBUTING'], answer: 2, feedback: 'CONTRIBUTING ist eine übliche Datei für Anleitungen zur Projektmitarbeit.' },
    ],
    sources: [{ name: 'Open Source Initiative', url: 'https://opensource.org/osd' }, { name: 'Lizenzregeln des Linux-Kernels', url: 'https://docs.kernel.org/process/license-rules.html' }],
  },
  {
    id: 'terminal',
    title: 'Was ist ein Terminal?',
    level: 'Anfänger',
    description: 'Lies die Eingabeaufforderung und führe erste Kommandos ohne Administratorrechte aus.',
    sections: [
      { title: 'Das Fenster und der Interpreter', text: 'Im Terminal erscheinen Eingabe und Ausgabe als Text. Eine Shell wie Bash interpretiert deine Eingabe. Eine typische Eingabeaufforderung zeigt Benutzername, Rechnername und aktuelles Verzeichnis, gefolgt von einem Zeichen für den Beginn der Eingabe.' },
      { title: 'Befehl, Optionen und Eingabe', text: 'Der erste Ausdruck ist häufig der Befehlsname. Bei ls -l /etc wählt -l die lange Darstellung und /etc ist der Pfad. Gib bei Beispielen nur den Befehl ein. Ein vorangestelltes $ in einer Anleitung stellt häufig die Eingabeaufforderung dar.', code: 'pwd\nls -l /etc\nwhoami' },
      { title: 'Hilfe und Verlauf', text: 'Viele Werkzeuge zeigen mit --help eine Übersicht. man öffnet installierte Referenzseiten. Eine interaktive Shell bietet oft Verlauf über die Pfeil-nach-oben-Taste und Vervollständigung per Tab. Im Terminal-Simulator zeigt help die verfügbaren Kommandos.' },
    ],
    task: { title: 'Deinen Standort abfragen', text: 'Starte den Terminal-Simulator. Gib pwd ein, wechsle mit cd / an die Wurzel und gib pwd erneut ein. Rufe die letzte Eingabe mit Pfeil nach oben ab.', expected: 'Die zweite Ausgabe von pwd ist /. Pfeil nach oben ruft den zuletzt eingegebenen Befehl in die Eingabezeile zurück.' },
    quiz: [
      { prompt: 'Welches Programm interpretiert deine Eingabe in einer interaktiven Bash-Sitzung?', options: ['Der Bootloader', 'Die Shell', 'Der Desktop-Hintergrund'], answer: 1, feedback: 'Die Shell verarbeitet die Eingabe und startet die nötigen Programme.' },
      { prompt: 'Welcher Befehl zeigt dein aktuelles Verzeichnis?', options: ['cd', 'whoami', 'pwd'], answer: 2, feedback: 'pwd gibt den Pfad des aktuellen Arbeitsverzeichnisses aus.' },
      { prompt: 'Welche Taste vervollständigt in vielen Shells einen begonnenen Pfad?', options: ['Tab', 'Escape', 'F1'], answer: 0, feedback: 'Tab fordert die angebotene Vervollständigung an.' },
    ],
    sources: [bash, coreutils],
  },
  {
    id: 'dateien-und-verzeichnisse',
    title: 'Dateien und Verzeichnisse',
    level: 'Anfänger',
    description: 'Navigiere mit absoluten und relativen Pfaden durch den Linux-Verzeichnisbaum.',
    sections: [
      { title: 'Der Baum startet bei /', text: 'Ein mit / beginnender Pfad ist absolut. Ein relativer Pfad wird ab dem aktuellen Arbeitsverzeichnis ausgewertet. .. bezeichnet das übergeordnete Verzeichnis, während . für das aktuelle Verzeichnis steht.' },
      { title: 'Namen und Anführungszeichen', text: 'Auf typischen Linux-Dateisystemen können notiz.txt und Notiz.txt zwei verschiedene Dateien sein. Leerzeichen trennen in der Shell Argumente. Setze einen Pfad mit Leerzeichen in Anführungszeichen, damit er als ein Argument ankommt.', code: 'mkdir "Linux Notizen"\ncd "Linux Notizen"\ntouch notiz.txt\nls' },
      { title: 'Dateien kopieren und lesen', text: 'cp übernimmt eine Quelle und ein Ziel. Ein vorhandenes Ziel kann überschrieben werden. cp -i fragt vor dem Überschreiben nach. cat liest eine Datei und gibt ihren Inhalt im Terminal aus.', code: 'cp -i notiz.txt kopie.txt\ncat kopie.txt' },
    ],
    task: { title: 'Kopiere eine Datei im Simulator', text: 'Lege in deinem Startverzeichnis mit mkdir uebung einen Ordner an. Wechsle mit cd uebung dorthin, erzeuge mit touch notiz.txt eine Datei und kopiere sie mit cp notiz.txt kopie.txt. Prüfe das Ergebnis mit ls.', expected: 'Im Ordner uebung sind die beiden Namen notiz.txt und kopie.txt sichtbar. Beide Dateien sind leer.' },
    quiz: [
      { prompt: 'Welcher Pfad ist absolut?', options: ['../notiz.txt', '/home/lea/notiz.txt', './notiz.txt'], answer: 1, feedback: 'Ein absoluter Pfad beginnt an der Wurzel /.' },
      { prompt: 'Wofür steht .. in einem Pfad?', options: ['Für das übergeordnete Verzeichnis', 'Für alle versteckten Dateien', 'Für das Home-Verzeichnis jeder Sitzung'], answer: 0, feedback: '.. bezeichnet den übergeordneten Verzeichniseintrag.' },
      { prompt: 'Wie gibst du einen Ordner mit dem Namen Linux Notizen als einzelnes Argument an?', options: ['cd Linux Notizen', 'cd Linux/Notizen', 'cd "Linux Notizen"'], answer: 2, feedback: 'Die Anführungszeichen schützen das Leerzeichen vor der Aufteilung in zwei Argumente.' },
    ],
    sources: [bash, coreutils, { name: 'Linux-Pfadauflösung', url: 'https://man7.org/linux/man-pages/man7/path_resolution.7.html' }],
  },
  {
    id: 'software-installieren',
    title: 'Software installieren',
    level: 'Anfänger',
    description: 'Finde Software über die Paketquellen deiner Distribution und prüfe die geplanten Änderungen.',
    sections: [
      { title: 'Software über Paketquellen beziehen', text: 'Eine Paketquelle enthält Pakete und Metadaten. Der Paketmanager sucht darin Programme, prüft die vorgesehenen Signaturen und löst Abhängigkeiten auf. Grafische Softwarezentren bieten dafür oft eine Oberfläche.' },
      { title: 'Vorschau für Debian und Ubuntu', text: 'apt search sucht nach passenden Paketen. apt show zeigt Angaben zu einer Auswahl. apt -s install simuliert die Installation und zeigt die geplanten Schritte. Die tatsächliche Installation in die Systembasis erfordert passende Rechte.', code: 'apt search "^hello$"\napt show hello\napt -s install hello' },
      { title: 'Andere Formate und Systemmodelle', text: 'Flatpak-Anwendungen können eigene Laufzeitumgebungen mitbringen. Manche Distributionen aktualisieren ihre Systembasis als zusammenhängenden Stand und sehen etwa Flatpak für Desktop-Anwendungen vor. Nutze die Schritte und Paketnamen deiner Distribution.' },
    ],
    task: { title: 'Lies einen Paketnamen und seine Beschreibung', text: 'Nutze apt show hello auf einem Debian- oder Ubuntu-System mit aktuellem Paketindex. Alternativ öffne ein Paket im grafischen Softwarezentrum und finde Name und Kurzbeschreibung.', expected: 'Du kannst den Paketnamen nennen und in einem Satz beschreiben, welche Funktion das Programm erfüllt. Bei hello ist es die Ausgabe eines Begrüßungstexts.' },
    quiz: [
      { prompt: 'Wo sucht ein Paketmanager nach den verfügbaren Versionen eines Pakets?', options: ['Im BIOS', 'Im Verlauf des Dateimanagers', 'In den konfigurierten Paketquellen'], answer: 2, feedback: 'Die Paketquellen liefern Pakete und Metadaten für Suche und Installation.' },
      { prompt: 'Was macht apt -s install hello?', options: ['Zeigt eine Simulation der geplanten Installation', 'Aktualisiert den Kernel', 'Löscht das Paket hello'], answer: 0, feedback: 'Die Option -s simuliert die Aktion und hilft, geplante Änderungen zu prüfen.' },
      { prompt: 'Welche Aufgabe hat eine Abhängigkeit?', options: ['Sie benennt den Rechner um.', 'Sie stellt benötigte Bibliotheken oder Werkzeuge bereit.', 'Sie setzt das Datum des Systems zurück.'], answer: 1, feedback: 'Abhängigkeiten bezeichnen Software, die das Paket für seine vorgesehenen Funktionen benötigt.' },
    ],
    sources: [debian, { name: 'APT-Handbuch bei Debian', url: 'https://manpages.debian.org/stable/apt/apt.8.en.html' }, { name: 'Flatpak-Dokumentation', url: 'https://docs.flatpak.org/en/latest/basic-concepts.html' }],
  },
  {
    id: 'dateiberechtigungen',
    title: 'Dateiberechtigungen',
    level: 'Fortgeschritten',
    description: 'Lies Zugriffsrechte, ändere sie für eine Übungsdatei und verstehe die Rolle der umask.',
    sections: [
      { title: 'Drei Gruppen von Rechten', text: 'ls -l zeigt den Dateityp und die Rechte für Eigentümer, Gruppe und alle übrigen Benutzer. r steht für Lesen, w für Schreiben und x für Ausführen. Bei einem Verzeichnis ermöglicht x den Zugriff auf Einträge über ihren Namen.' },
      { title: 'Symbolische und numerische Rechte', text: 'chmod u=rw,go= datei gibt dem Eigentümer Lese- und Schreibrechte und entfernt die Rechte für Gruppe und übrige Benutzer. Der gleichwertige Modus 600 setzt in der ersten Stelle 4 für Lesen und 2 für Schreiben zusammen.', code: 'touch rechte-uebung.txt\nls -l rechte-uebung.txt\nchmod 600 rechte-uebung.txt\nls -l rechte-uebung.txt' },
      { title: 'Vorgaben beim Erstellen', text: 'Die umask entfernt bestimmte Bits aus den von einem Programm angeforderten Rechten neuer Dateien. Bei verbreiteten Programmen ergeben die angeforderten Dateirechte 666 und die umask 022 zusammen den Modus 644. Vorhandene Dateien behalten ihre bestehenden Rechte.' },
    ],
    task: { title: 'Prüfe den Modus 600', text: 'Führe den Beispielblock in einem neuen Übungsverzeichnis aus. Lies die Rechte der erstellten Datei nach dem chmod-Aufruf.', expected: 'Die erste Spalte von ls -l beginnt mit -rw-------. Nur der Eigentümer erhält Lese- und Schreibrechte über die regulären Modusbits.' },
    quiz: [
      { prompt: 'Welchen Modus haben die Rechte rw------- als Zahl?', options: ['644', '660', '600'], answer: 2, feedback: 'Lesen und Schreiben ergeben 4 + 2 = 6 für den Eigentümer. Die anderen Stellen sind 0.' },
      { prompt: 'Was ermöglicht das x-Recht an einem Verzeichnis?', options: ['Den Zugriff auf einen enthaltenen Eintrag über seinen Namen', 'Das Umformatieren des Datenträgers', 'Den automatischen Start jedes enthaltenen Programms'], answer: 0, feedback: 'Das Suchrecht x ermöglicht die Pfadauflösung durch das Verzeichnis. Für das Auflisten der Namen brauchst du außerdem passende Leserechte.' },
      { prompt: 'Wann greift die umask?', options: ['Bei jedem Lesen einer Datei', 'Beim Anlegen neuer Dateien oder Verzeichnisse', 'Nur beim Wechsel der Benutzergruppe'], answer: 1, feedback: 'Die umask schränkt die bei der Erstellung angeforderten Berechtigungen ein.' },
    ],
    sources: [{ name: 'GNU chmod-Referenz bei Debian', url: 'https://manpages.debian.org/stable/coreutils/chmod.1.en.html' }, { name: 'Linux-Manpage zur umask', url: 'https://man7.org/linux/man-pages/man2/umask.2.html' }],
  },
  {
    id: 'benutzer-und-gruppen',
    title: 'Benutzer und Gruppen',
    level: 'Fortgeschritten',
    description: 'Lies UID und GID und setze Administratorrechte nur für gezielte Aufgaben ein.',
    sections: [
      { title: 'Identitäten und Gruppen', text: 'Der Kernel arbeitet mit numerischen Benutzer- und Gruppenkennungen. id zeigt die UID, die primäre GID und zusätzliche Gruppen des aktuellen Prozesses an. Die Namen kommen aus der für das System eingerichteten Kontodatenbank.', code: 'id\nid -u\nid -gn' },
      { title: 'Dateien gemeinsam nutzen', text: 'Eine Gruppe kann mehreren Konten Zugriff auf Projektdateien geben. An einem Verzeichnis mit gesetztem setgid-Bit erben neue Einträge die Gruppe des Verzeichnisses. Lese- und Schreibrechte der Dateien gelten weiterhin nach den zugewiesenen Regeln.' },
      { title: 'Gezielt privilegiert arbeiten', text: 'Root hat die UID 0. Wenn sudo eingerichtet ist, erlaubt eine Richtlinie bestimmten Konten, einen ausgewählten Befehl mit einer anderen Identität auszuführen. Programme im Home-Verzeichnis kannst du gewöhnlich mit deinem eigenen Konto bearbeiten.' },
    ],
    task: { title: 'Lies deine Gruppenidentität aus', text: 'Führe id und id -gn aus. Vergleiche den einzelnen Namen aus id -gn mit der Angabe hinter gid= in der ausführlichen Ausgabe.', expected: 'id -gn zeigt den Namen der primären Gruppe. Die ausführliche Ausgabe führt sie bei gid= mit ihrer Nummer auf und nennt weitere Gruppen in der Gruppenliste.' },
    quiz: [
      { prompt: 'Was zeigt id -u?', options: ['Die numerische Benutzerkennung', 'Den Namen des aktuellen Rechners', 'Die numerische Gruppenkennung'], answer: 0, feedback: 'Die Option -u zeigt die Benutzerkennung UID.' },
      { prompt: 'Wozu dient das setgid-Bit auf einem Teamverzeichnis?', options: ['Es meldet alle Teammitglieder an.', 'Es überträgt die Gruppe des Verzeichnisses auf neue Einträge.', 'Es verleiht allen Dateien Root-Rechte.'], answer: 1, feedback: 'Neue Einträge können die Projektgruppe des Verzeichnisses erben. Die regulären Zugriffsrechte sind weiterhin relevant.' },
      { prompt: 'Welche UID kennzeichnet das privilegierte Root-Konto?', options: ['1000', '65534', '0'], answer: 2, feedback: 'Die UID 0 identifiziert das privilegierte Konto.' },
    ],
    sources: [{ name: 'GNU id-Referenz bei Debian', url: 'https://manpages.debian.org/stable/coreutils/id.1.en.html' }, debian, { name: 'sudo-Handbuch', url: 'https://www.sudo.ws/docs/man/sudo.man/' }],
  },
  {
    id: 'init-systeme',
    title: 'systemd und andere Init-Systeme',
    level: 'Fortgeschritten',
    description: 'Finde den Prozess mit PID 1 und ordne Dienste und Startregeln deinem System zu.',
    sections: [
      { title: 'Der erste Benutzerprozess', text: 'Nach den frühen Boot-Schritten läuft ein Init-Programm als Prozess mit PID 1. Von dort aus starten Dienste, Anmeldeoberflächen und weitere Prozesse. Welche Werkzeuge du zur Dienstverwaltung nutzt, hängt vom System ab.', code: 'ps -p 1 -o pid,comm,args' },
      { title: 'Units auf systemd-Systemen', text: 'systemctl list-units listet die dem laufenden Manager bekannten Units. Eine Unit kann einen Dienst, Timer, Mount oder Socket beschreiben. Ein Neustart eines Dienstes betrifft den aktuellen Zustand. Eine Aktivierung durch enable legt die vorgesehene Einbindung für künftige Starts fest.', code: 'systemctl list-units --type=service --state=running' },
      { title: 'OpenRC und runit', text: 'OpenRC ordnet Dienste Runlevels zu und berücksichtigt Abhängigkeiten zwischen ihnen. rc-status zeigt den Status einer Auswahl. runit überwacht Dienste mit runsv und steuert sie über sv. Namen und Verzeichnisse der Dienste richten sich nach der Distribution.' },
    ],
    task: { title: 'Identifiziere den Prozess mit PID 1', text: 'Führe den ps-Befehl in einer lokalen Linux-Umgebung aus. Findest du systemd, prüfe die laufenden Service-Units. In einem Container kann PID 1 der Hauptprozess des Containers sein.', expected: 'Du kannst den Namen und die PID 1 aus der ersten Ausgabe ablesen und die passende Art der Dienstverwaltung deiner Umgebung zuordnen.' },
    quiz: [
      { prompt: 'Welche PID hat das Init-Programm im initialen PID-Namespace?', options: ['0', '1000', '1'], answer: 2, feedback: 'PID 1 gehört dort dem Init-Programm.' },
      { prompt: 'Welche systemd-Unit beschreibt einen Zeitplan?', options: ['Eine Timer-Unit', 'Eine Mount-Unit', 'Eine Path-Unit'], answer: 0, feedback: 'Eine Timer-Unit löst Aktivierungen zu konfigurierten Zeitpunkten aus.' },
      { prompt: 'Welches Werkzeug zeigt Dienste in OpenRC-Runlevels?', options: ['pacman', 'rc-status', 'systemctl show'], answer: 1, feedback: 'rc-status fragt die OpenRC-Dienstverwaltung ab.' },
    ],
    sources: [
      { name: 'systemctl-Handbuch', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemctl.html' },
      { name: 'OpenRC-Projekt', url: 'https://github.com/OpenRC/openrc' },
      { name: 'Void Linux Handbook zu runit', url: 'https://docs.voidlinux.org/config/services/' },
    ],
  },
  {
    id: 'paketmanager',
    title: 'Paketmanager',
    level: 'Fortgeschritten',
    description: 'Unterscheide Paketindex und installierten Stand und lies Abhängigkeiten und Herkunft.',
    sections: [
      { title: 'Zwei Zustände', text: 'Der Paketindex beschreibt die in den eingerichteten Quellen verfügbaren Pakete. Die lokale Paketdatenbank beschreibt den installierten Stand. Bei APT lädt apt update neue Indexdaten, während apt upgrade auf ihrer Grundlage Aktualisierungen anwenden kann.' },
      { title: 'Herkunft und Dateiliste prüfen', text: 'Auf Debian und Ubuntu zeigt apt-cache policy installierte Version, Kandidatenversion und Quellen eines Pakets. Auf Fedora zeigt dnf info Metadaten, während rpm -q und rpm -ql die lokale Datenbank nach Paket und Dateiliste abfragen.', code: 'apt-cache policy bash\ndpkg -L bash' },
      { title: 'Modell der Distribution beachten', text: 'Auf Arch Linux gehören die Synchronisation von Paketdatenbanken und das vollständige Upgrade zusammen. Die Kombination pacman -Syu führt beides aus. Systemstände, die als zusammenhängende Images verwaltet werden, brauchen die vom Projekt vorgesehene Aktualisierungsmethode.' },
    ],
    task: { title: 'Vergleiche installiert und verfügbar', text: 'Lies auf einem APT-System apt-cache policy bash. Auf Fedora kannst du stattdessen rpm -q bash und dnf info bash verwenden. Halte fest, welcher Wert lokal installiert ist und welche Quelle der Manager anzeigt.', expected: 'Du unterscheidest die lokale Version von den Angaben der Paketquelle. Die installierte und die verfügbare Version dürfen identisch sein.' },
    quiz: [
      { prompt: 'Welche Aktion aktualisiert bei APT den Index der verfügbaren Pakete?', options: ['apt search', 'apt update', 'dpkg -L'], answer: 1, feedback: 'apt update bezieht neue Paketlisten aus den eingerichteten Quellen.' },
      { prompt: 'Welche Daten fragt dpkg -L bash ab?', options: ['Offene Netzwerkports', 'Die Liste verfügbarer Kernelmodule', 'Die vom installierten Paket registrierten Pfade'], answer: 2, feedback: 'dpkg -L zeigt die im installierten Paket registrierten Pfade.' },
      { prompt: 'Welche Optionenkombination von pacman aktualisiert Datenbanken und das gesamte System?', options: ['-Syu', '-Q', '-Ss'], answer: 0, feedback: 'S und y aktualisieren die Quellenmetadaten im Synchronisationsmodus. u wendet das Systemupgrade an.' },
    ],
    sources: [{ name: 'APT-Handbuch bei Debian', url: 'https://manpages.debian.org/stable/apt/apt.8.en.html' }, { name: 'DNF 5-Befehlsreferenz', url: 'https://dnf5.readthedocs.io/en/latest/commands/index.html' }, { name: 'ArchWiki zu Pacman', url: 'https://wiki.archlinux.org/title/Pacman' }],
  },
  {
    id: 'shell-scripting',
    title: 'Shell-Scripting',
    level: 'Fortgeschritten',
    description: 'Schreibe ein kleines portables Skript mit Argument, Test und aussagekräftigem Exit-Status.',
    sections: [
      { title: 'Positionsargumente schützen', text: 'Beim Aufruf erhält die Shell Argumente als $1, $2 und so weiter. Schreibe "$1", damit ein Name mit Leerzeichen bei der Verwendung als ein Argument übergeben wird. "$@" erhält die Grenzen aller ursprünglichen Argumente.' },
      { title: 'Bedingungen testen Dateien', text: 'Der Test [ -f "$1" ] ist erfolgreich, wenn das erste Argument auf eine reguläre Datei zeigt. In einer if-Anweisung entscheidet der Exit-Status des Tests, welcher Block ausgeführt wird.', code: '#!/bin/sh\nif [ "$#" -eq 1 ] && [ -f "$1" ]; then\n  printf \'Datei gefunden: %s\\n\' "$1"\nelse\n  printf \'Bitte eine vorhandene Datei angeben.\\n\' >&2\n  exit 1\nfi' },
      { title: 'Rückgabewerte lesen', text: 'Ein Exit-Status 0 steht konventionsgemäß für Erfolg. Bei Fehlern kann ein Skript einen anderen Wert ausgeben. Speichere den Status mit status=$? unmittelbar nach dem Aufruf, wenn du ihn später auswerten möchtest.' },
    ],
    task: { title: 'Teste beide Skriptpfade', text: 'Speichere das Beispiel als pruefen.sh in einem Übungsverzeichnis. Erstelle mit touch "meine notiz.txt" eine Datei. Führe sh pruefen.sh "meine notiz.txt" und sh pruefen.sh "fehlt.txt" aus und prüfe nach jedem Aufruf mit echo $? den Status.', expected: 'Der erste Aufruf gibt den vollständigen Dateinamen aus und liefert 0. Der zweite schreibt die Fehlermeldung in die Standardfehlerausgabe und liefert 1.' },
    quiz: [
      { prompt: 'Welche Schreibweise erhält den Inhalt des ersten Arguments einschließlich seiner Leerzeichen?', options: ['$1', '"$1"', '$?'], answer: 1, feedback: 'Doppelte Anführungszeichen bewahren Leerzeichen innerhalb der expandierten Variable.' },
      { prompt: 'Welche Bedeutung hat der Exit-Status 0 nach Unix-Konvention?', options: ['Der Befehl war erfolgreich.', 'Der Aufruf lief mit Root-Rechten.', 'Die Datei ist leer.'], answer: 0, feedback: '0 steht für Erfolg. Andere Werte können je nach Programm verschiedene Ergebnisse anzeigen.' },
      { prompt: 'Welcher Dateideskriptor steht für die Standardfehlerausgabe?', options: ['0', '1', '2'], answer: 2, feedback: 'Dateideskriptor 2 ist die Standardfehlerausgabe. Das Beispiel leitet die Meldung dorthin um.' },
    ],
    sources: [bash, { name: 'POSIX Shell Command Language', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html' }],
  },
  {
    id: 'netzwerkgrundlagen',
    title: 'Netzwerkgrundlagen',
    level: 'Fortgeschritten',
    description: 'Lies Schnittstellen, Adressen, Standardroute und Namensauflösung mit lokalen Diagnosebefehlen.',
    sections: [
      { title: 'Schnittstellen und Adressen', text: 'Eine Schnittstelle verbindet das System beispielsweise per Ethernet oder WLAN mit einem Netz. IP-Adressen identifizieren erreichbare Endpunkte. lo ist die Loopback-Schnittstelle für lokale Kommunikation. ip -brief address fasst Schnittstellen und ihre Adressen zusammen.', code: 'ip -brief address\nip route show default' },
      { title: 'Route und Namensauflösung', text: 'Eine Standardroute kommt zum Einsatz, wenn keine spezifischere Route passt. DNS und lokale Einträge können Namen in Adressen auflösen. getent hosts localhost nutzt die vom System konfigurierte Namensauflösung.', code: 'getent hosts localhost\nping -c 2 127.0.0.1' },
      { title: 'Vom Nahen zum Fernen prüfen', text: 'Prüfe bei einer Störung zunächst, ob die lokale Schnittstelle eine Adresse besitzt. Kontrolliere anschließend die Route und löse den Namen des gewünschten Ziels auf. Ein erfolgreicher Ping prüft die Erreichbarkeit für ICMP und sagt für sich allein wenig über eine konkrete Anwendung aus.' },
    ],
    task: { title: 'Loopback und Standardroute lesen', text: 'Führe ip -brief address und ip route show default aus. Suche lo und finde, falls vorhanden, das Gerät hinter dev in der Standardroute.', expected: 'lo ist die Loopback-Schnittstelle und trägt typischerweise 127.0.0.1/8 und gegebenenfalls ::1/128. Die Standardroute kann ein anderes Gerät ausweisen oder auf einem isolierten System fehlen.' },
    quiz: [
      { prompt: 'Was zeigt ip -brief address?', options: ['Alle gespeicherten WLAN-Passwörter', 'Einen Überblick über Schnittstellen und Adressen', 'Alle DNS-Zonen des Internets'], answer: 1, feedback: 'Die Kurzausgabe enthält Schnittstellennamen, Zustand und zugehörige Adressen.' },
      { prompt: 'Welche Schnittstelle gehört meist zu 127.0.0.1?', options: ['lo', 'eth0', 'wlan0'], answer: 0, feedback: '127.0.0.1 ist eine IPv4-Loopback-Adresse auf dem eigenen Rechner.' },
      { prompt: 'Wann verwendet das System eine Standardroute?', options: ['Bei jedem Dateizugriff', 'Beim Ändern der Auflösung', 'Wenn keine spezifischere Route passt'], answer: 2, feedback: 'Die Standardroute deckt Ziele ab, für die keine passendere Route gewählt wird.' },
    ],
    sources: [{ name: 'iproute2-Referenz bei Debian', url: 'https://manpages.debian.org/stable/iproute2/ip.8.en.html' }, { name: 'Linux-Manpage zu ip-route', url: 'https://man7.org/linux/man-pages/man8/ip-route.8.html' }, debian],
  },
  {
    id: 'prozesse-und-ressourcen',
    title: 'Prozesse und Ressourcen',
    level: 'Fortgeschritten',
    description: 'Finde eigene Prozesse und ordne CPU- und Speicherkennzahlen richtig ein.',
    sections: [
      { title: 'Die Kennung eines Prozesses', text: 'Jeder sichtbare Prozess hat in deinem PID-Namespace eine numerische Kennung. ps zeigt eine Momentaufnahme. Über die Elternkennung PPID kannst du zuordnen, welcher Prozess einen anderen gestartet hat.', code: 'ps -u "$(id -un)" -o pid,ppid,%cpu,%mem,args' },
      { title: 'Messwerte einordnen', text: 'top zeigt eine regelmäßig aktualisierte Sicht. Bei free -h berücksichtigt available Speicher, den Linux voraussichtlich für neue Programme bereitstellen kann. Der als Cache genutzte Anteil kann bei Bedarf teilweise freigegeben werden.', code: 'free -h' },
      { title: 'Einen eigenen Prozess beenden', text: 'SIGTERM fordert einen Prozess zum Beenden auf. Er kann das Signal behandeln und vor dem Stoppen aufräumen. Führe das Beispiel in einer Übungs-Shell aus. Es speichert die Kennung des gerade selbst gestarteten Prozesses.', code: 'sleep 60 &\nuebung_pid=$!\nps -p "$uebung_pid" -o pid,comm\nkill -TERM "$uebung_pid"' },
    ],
    task: { title: 'Verfolge einen kurzlebigen Übungsprozess', text: 'Starte sleep 60 im Hintergrund wie gezeigt. Lies seinen Namen und seine PID aus, sende das Signal und prüfe mit ps -p "$uebung_pid", ob er noch läuft.', expected: 'Die erste Abfrage zeigt sleep. Nach SIGTERM endet der Übungsprozess und die zweite Abfrage enthält keinen Eintrag für diese PID.' },
    quiz: [
      { prompt: 'Was bedeutet PPID?', options: ['Kennung des Elternprozesses', 'Anzahl verfügbarer CPU-Kerne', 'Größe des Prozessspeichers'], answer: 0, feedback: 'PPID steht für Parent Process ID.' },
      { prompt: 'Welcher Wert von free -h hilft bei der Einschätzung, wie viel Speicher neue Anwendungen nutzen können?', options: ['shared', 'available', 'total'], answer: 1, feedback: 'available berücksichtigt voraussichtlich nutzbare Anteile einschließlich freigebbaren Caches.' },
      { prompt: 'Wozu dient SIGTERM?', options: ['Es aktualisiert das Programm.', 'Es zeigt den Speicherverbrauch.', 'Es fordert den Prozess zum Beenden auf.'], answer: 2, feedback: 'Ein Prozess kann SIGTERM behandeln, beispielsweise um offene Daten geordnet zu speichern.' },
    ],
    sources: [{ name: 'procps-Projekt', url: 'https://gitlab.com/procps-ng/procps' }, { name: 'Linux-Manpage zu Signalen', url: 'https://man7.org/linux/man-pages/man7/signal.7.html' }, bash],
  },
  {
    id: 'kernel-architektur',
    title: 'Kernel-Architektur',
    level: 'Experten',
    description: 'Verfolge den Weg vom Systemaufruf über den Virtual File System Layer bis zum Treiber.',
    sections: [
      { title: 'Kernelmodus und Benutzerraum', text: 'Linux implementiert einen monolithischen Kernel mit optional ladbaren Modulen. Scheduler, Speicherverwaltung und viele Treiber laufen im Kernelmodus. Ein Systemaufruf wechselt in den Kernel und übergibt die Anfrage an den passenden Codepfad.' },
      { title: 'Eine Dateischnittstelle für viele Dateisysteme', text: 'Das Virtual File System vermittelt Dateizugriffe an die Implementierung des eingehängten Dateisystems. Es verwaltet unter anderem Objekte für Inodes, Verzeichniseinträge und geöffnete Dateien. Ein read-Aufruf kann bei einem regulären Dateisystem aus dem Seitencache bedient werden.' },
      { title: 'Eine harmlose Aufrufspur lesen', text: 'strace beobachtet Systemaufrufe eines eigenen Prozesses. Der Filter begrenzt die Ausgabe auf openat, read und close. Bei dynamischen Programmen erscheinen auch Bibliotheken und Konfigurationsdateien in der Spur.', code: 'strace -e trace=openat,read,close cat /etc/os-release' },
    ],
    task: { title: 'Ordne einen Pfad einem Dateideskriptor zu', text: 'Starte das Beispiel auf einem Testsystem mit installiertem strace. Finde eine Zeile mit /etc/os-release und einen folgenden Leseaufruf mit dem zurückgegebenen Deskriptor.', expected: 'openat meldet bei Erfolg eine Zahl ab 0 als Dateideskriptor. Ein anschließendes read nutzt diese Zahl als erstes Argument.' },
    quiz: [
      { prompt: 'Welcher Mechanismus vermittelt einen Dateizugriff an verschiedene Linux-Dateisysteme?', options: ['Der Display Manager', 'Der VFS Layer', 'Der Hardware-Uhrentreiber'], answer: 1, feedback: 'Das VFS stellt eine gemeinsame Schnittstelle bereit und ruft die zugehörige Dateisystemimplementierung auf.' },
      { prompt: 'Was ist das Ergebnis eines erfolgreichen openat-Systemaufrufs?', options: ['Die Prozesskennung des Treibers', 'Die Dateigröße in Blöcken', 'Ein Dateideskriptor'], answer: 2, feedback: 'Ein Deskriptor ist eine prozessbezogene Nummer für das geöffnete Objekt.' },
      { prompt: 'Welche Eigenschaft trifft auf ein geladenes Linux-Kernelmodul zu?', options: ['Es erweitert den im Kernelmodus laufenden Kernel.', 'Es verwendet stets einen eigenen Gastkernel.', 'Es ist ein reines Desktop-Thema.'], answer: 0, feedback: 'Geladene Module werden Teil des laufenden Kernels und arbeiten mit seinen Privilegien.' },
    ],
    sources: [{ name: 'Linux-Dokumentation zum VFS', url: 'https://docs.kernel.org/filesystems/vfs.html' }, { name: 'strace-Projekt', url: 'https://strace.io/' }],
  },
  {
    id: 'boot-prozess',
    title: 'Boot-Prozess',
    level: 'Experten',
    description: 'Ordne Firmware, Bootloader, Initramfs, Root-Dateisystem und PID 1 einer Boot-Kette zu.',
    sections: [
      { title: 'Von der Firmware zum Kernel', text: 'UEFI kann ein Startprogramm von der EFI-Systempartition laden und bei aktiviertem Secure Boot dessen Vertrauenskette prüfen. Ein Bootloader oder EFI-fähiges Kernel-Image übergibt die konfigurierten Kernelparameter. Ältere BIOS-Installationen nutzen einen anderen Startpfad.' },
      { title: 'Der Übergang zum installierten System', text: 'Der Kernel kann ein Initramfs auspacken und dessen /init starten. Dieser frühe Benutzerprozess kann etwa Treiber laden, Speicherschichten zusammenfügen oder eine verschlüsselte Root-Partition zugänglich machen. Anschließend startet die Init-Umgebung des eigentlichen Systems.' },
      { title: 'Den aktuellen Start untersuchen', text: 'Die Kernelparameter sind unter /proc/cmdline lesbar. Auf systemd-Systemen zeigt journalctl -b -k die für dich zugänglichen Kernelmeldungen des aktuellen Starts. Achte beim Teilen auf lokale Kennungen und Informationen zum eigenen Rechner.', code: 'cat /proc/cmdline\njournalctl -b -k --no-pager | head -n 25' },
    ],
    task: { title: 'Finde einen Kernelparameter', text: 'Lies /proc/cmdline auf einem Testsystem und prüfe auf das Vorhandensein von /sys/firmware/efi. Suche einen Parameter wie root= oder quiet und erkläre dessen Zweck nach der Kernelreferenz.', expected: 'root= beschreibt in vielen Konfigurationen das vorgesehene Root-Dateisystem. quiet reduziert die Ausgabe beim Start. Das Verzeichnis /sys/firmware/efi weist bei einem üblichen Kernel auf einen EFI-Start hin.' },
    quiz: [
      { prompt: 'Wo findet UEFI üblicherweise EFI-Startprogramme einer Installation?', options: ['Auf der EFI-Systempartition', 'Im Home-Verzeichnis', 'Im Paketcache'], answer: 0, feedback: 'Die EFI-Systempartition enthält Dateien, die die Firmware oder die EFI-Boot-Kette laden kann.' },
      { prompt: 'Wann kommt ein Initramfs zum Einsatz?', options: ['Erst nach der grafischen Anmeldung', 'Beim frühen Start vor dem Wechsel zum eigentlichen Root-Dateisystem', 'Beim Herunterladen von Browser-Erweiterungen'], answer: 1, feedback: 'Das frühe Dateisystem ermöglicht die Vorbereitung des eigentlichen Wurzelspeichers.' },
      { prompt: 'Wo liest du die aktiven Kernelparameter?', options: ['/etc/hosts', '/proc/uptime', '/proc/cmdline'], answer: 2, feedback: '/proc/cmdline enthält die dem laufenden Kernel übergebenen Startparameter.' },
    ],
    sources: [{ name: 'Linux-Dokumentation zum EFI Boot Stub', url: 'https://docs.kernel.org/admin-guide/efi-stub.html' }, { name: 'Linux-Dokumentation zu Initramfs', url: 'https://docs.kernel.org/filesystems/ramfs-rootfs-initramfs.html' }, { name: 'Linux-Kernelparameter', url: 'https://docs.kernel.org/admin-guide/kernel-parameters.html' }],
  },
  {
    id: 'dateisysteme',
    title: 'Dateisysteme',
    level: 'Experten',
    description: 'Unterscheide Geräte, Partitionen, Mounts und Eigenschaften von Ext4, Btrfs und XFS.',
    sections: [
      { title: 'Vom Blockgerät zum sichtbaren Pfad', text: 'Auf einer SSD liegen häufig Partitionen, die jeweils ein Dateisystem oder eine weitere Speicherschicht enthalten. Ein Mount hängt ein Dateisystem an einen Pfad des Verzeichnisbaums. findmnt -T löst einen gegebenen Pfad zum zugehörigen Mount auf.', code: 'lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS\nfindmnt -T "$HOME" -o TARGET,SOURCE,FSTYPE,OPTIONS' },
      { title: 'Journaling und Copy-on-Write', text: 'Ext4 und XFS nutzen ein Journal für die Konsistenz von Dateisystemänderungen. Btrfs schreibt neue Versionen geänderter Datenstrukturen und bietet unter anderem Subvolumes, Snapshots und Prüfsummen. Welche Funktion sinnvoll ist, hängt von Ausfallszenario, Wiederherstellung und Verwaltungsaufwand ab.' },
      { title: 'Belegung und Wiederherstellung', text: 'df -h berichtet Belegung aus Sicht eines Dateisystems. du -sh zählt Daten, die es unter einem Pfad erreicht. Geteilte Datenblöcke, Snapshots und noch geöffnete gelöschte Dateien können zu unterschiedlichen Ergebnissen führen. Ein Backup auf getrenntem Speicher schützt vor Verlust des Ausgangslaufwerks.', code: 'df -h "$HOME"\ndf -i "$HOME"' },
    ],
    task: { title: 'Ordne dein Home-Verzeichnis einem Mount zu', text: 'Führe findmnt -T "$HOME" -o TARGET,SOURCE,FSTYPE aus. Vergleiche mit der Ausgabe für /. Halte fest, ob beide denselben Mount verwenden.', expected: 'Die Ausgabe enthält Einhängepunkt, Quelle und Dateisystemtyp. Unterschiedliche Einhängepunkte sind möglich, etwa bei einer separaten Home-Partition oder einem separat eingebundenen Subvolume.' },
    quiz: [
      { prompt: 'Welcher Befehl findet den Mount für einen vorhandenen Pfad?', options: ['ls -a', 'findmnt -T', 'uname -r'], answer: 1, feedback: 'findmnt -T bestimmt das für den bezeichneten Pfad zuständige Dateisystem.' },
      { prompt: 'Welche Eigenschaft bietet Btrfs?', options: ['Subvolumes und dateisystemseitige Snapshots', 'Ausschließlich Unterstützung für optische Medien', 'Eine eigene Ethernet-Schnittstelle pro Datei'], answer: 0, feedback: 'Subvolumes sind separat verwaltbare Wurzeln, die sich beispielsweise als Snapshot klonen lassen.' },
      { prompt: 'Was zeigt df -i auf üblichen Dateisystemen an?', options: ['Aktive Bildschirmauflösungen', 'Größe der Bootpartition in Bytes', 'Belegte und verfügbare Inodes'], answer: 2, feedback: 'Mit -i zeigt df die Inode-Belegung. Ein Dateisystem kann bei erschöpften Inodes trotz freier Datenblöcke keine neuen Dateien anlegen.' },
    ],
    sources: [
      { name: 'Linux-Dokumentation zu Ext4', url: 'https://docs.kernel.org/filesystems/ext4/index.html' },
      { name: 'Btrfs-Dokumentation', url: 'https://btrfs.readthedocs.io/en/latest/' },
      { name: 'Linux-Dokumentation zu XFS', url: 'https://docs.kernel.org/filesystems/xfs/index.html' },
      { name: 'findmnt-Handbuch', url: 'https://man7.org/linux/man-pages/man8/findmnt.8.html' },
    ],
  },
  {
    id: 'container',
    title: 'Container',
    level: 'Experten',
    description: 'Verstehe Image, Prozessisolation, Ressourcenbegrenzung und Persistenz.',
    sections: [
      { title: 'Ein Image liefert den Ausgangszustand', text: 'Ein Container-Image beschreibt ein Dateisystem und Einstellungen wie Programmstart oder Umgebungsvariablen. Die Container-Laufzeit ergänzt beim Start häufig eine beschreibbare Schicht. Ein Digest bezeichnet einen konkreten Inhalt. Ein Tag wie latest kann später auf einen anderen Stand zeigen.' },
      { title: 'Isolation und Ressourcen', text: 'Namespaces trennen die sichtbaren Prozessnummern, Mounts oder Netzwerkgeräte. cgroups gruppieren Prozesse und steuern Ressourcen. Container teilen den Kernel des Hosts. Verfügbare Dateien und Netzwerkzugriffe richten sich nach den Freigaben beim Start.' },
      { title: 'Wohin Daten geschrieben werden', text: 'Ein Volume oder bewusst eingebundener Hostpfad kann Daten über das Entfernen eines Containers hinaus verfügbar machen. Eine beschreibbare Containerschicht dient dem Lebenszyklus eines konkreten Containers. Erfasse in einem Backup-Plan deshalb die persistenten Daten und ihre Konfiguration.' },
    ],
    task: { title: 'Plane Daten für einen Beispielcontainer', text: 'Entwirf eine Installation für eine kleine Notiz-App. Das Programm kommt aus einem Image und speichert Notizen unter /data. Weise Image, Container und Volume je eine Aufgabe zu. Beschreibe, was beim Ersetzen des Containers erhalten bleiben soll.', expected: 'Das Image liefert das Programm. Der Container führt es aus. Ein an /data eingebundenes und gesichertes Volume erhält die Notizen über den Austausch des Containers hinweg.' },
    quiz: [
      { prompt: 'Wofür stehen cgroups?', options: ['Für Einschränkung und Messung von Ressourcen für Prozessgruppen', 'Für die Sortierung von Dateinamen im Desktop', 'Für die Kodierung eines ZIP-Archivs'], answer: 0, feedback: 'cgroups gruppieren Prozesse und geben Controllern eine Grundlage für Regeln etwa zu CPU und Speicher.' },
      { prompt: 'Welche Referenz bezeichnet einen konkreten Image-Inhalt?', options: ['Der frei umbenennbare Containername', 'Der Pfad /data', 'Ein kryptografischer Digest'], answer: 2, feedback: 'Der Digest wird aus dem referenzierten Inhalt berechnet.' },
      { prompt: 'Wo speicherst du Daten, die nach Entfernen eines Containers verfügbar bleiben sollen?', options: ['Im Arbeitsspeicher des Containerprozesses', 'In einem entsprechend eingebundenen Volume', 'In einer Variablen des Containerprozesses'], answer: 1, feedback: 'Ein Volume hat einen vom einzelnen Container unabhängigen Lebenszyklus.' },
    ],
    sources: [
      { name: 'OCI Image Specification', url: 'https://github.com/opencontainers/image-spec' },
      { name: 'Linux-Dokumentation zu cgroup v2', url: 'https://docs.kernel.org/admin-guide/cgroup-v2.html' },
      { name: 'Docker-Dokumentation zu Volumes', url: 'https://docs.docker.com/engine/storage/volumes/' },
    ],
  },
  {
    id: 'docker-und-podman',
    title: 'Docker und Podman',
    level: 'Experten',
    description: 'Vergleiche den Docker-Daemon mit Podman und starte einen kurzlebigen Übungscontainer.',
    sections: [
      { title: 'Verwaltungsmodelle', text: 'Die Docker-CLI kommuniziert gewöhnlich mit Docker Engine. Rootless Docker kann den Daemon in einer benutzereigenen Umgebung betreiben. Podman startet lokal Container ohne dauerhaften zentralen Daemon und kann ebenfalls rootless arbeiten. Die Einrichtung hängt von Distribution und Hostkonfiguration ab.' },
      { title: 'Ein kleiner Übungscontainer', text: 'Führe in einer Testumgebung einen der beiden Befehle mit dem dort bereits eingerichteten Werkzeug aus. Beim ersten Start lädt es das benannte Image. --rm räumt den beendeten Container auf. Das Beispiel gibt einen Text aus und veröffentlicht keinen Dienst.', code: 'podman run --rm docker.io/library/alpine:3 echo Hallo\n# Alternativ mit eingerichteter Docker Engine\ndocker run --rm docker.io/library/alpine:3 echo Hallo' },
      { title: 'Bei der Fehlersuche zwischen Laufzeit und Anwendung unterscheiden', text: 'podman info beziehungsweise docker info zeigt Details zur Laufzeit. podman ps -a oder docker ps -a listet auch angehaltene Container, sofern sie noch existieren. Bei einem entfernten Container brauchst du für spätere Untersuchungen anderweitig gespeicherte Logs.' },
    ],
    task: { title: 'Lies Ausgabe und Containerstatus', text: 'Wenn du Podman oder Docker bereits in einer Testumgebung eingerichtet hast, starte den Beispielcontainer mit einem der Befehle. Prüfe anschließend mit podman ps -a oder docker ps -a, ob der gerade beendete Container weiterhin aufgeführt ist.', expected: 'Das Programm im Container gibt Hallo aus. Nach dem Beenden entfernt --rm den Container einschließlich seiner beschreibbaren Dateisystemschicht. Das Image bleibt separat im lokalen Speicher.' },
    quiz: [
      { prompt: 'Wozu dient --rm bei einem üblichen Containeraufruf?', options: ['Es lädt das Image als Root herunter.', 'Es erzwingt einen neuesten Image-Tag.', 'Es entfernt den Container nach dem Beenden.'], answer: 2, feedback: 'Der beendete Container wird automatisch entfernt. Das Image bleibt dabei separat.' },
      { prompt: 'Welche Aussage trifft auf lokal laufendes Podman zu?', options: ['Podman kann Container ohne dauerhaften zentralen Daemon starten.', 'Podman benötigt immer Docker Engine.', 'Podman kann nur grafische Anwendungen starten.'], answer: 0, feedback: 'Podman nutzt lokal ein daemonloses Modell und bietet je nach Bedarf zusätzliche Dienste.' },
      { prompt: 'Was fragt podman ps -a ab?', options: ['Alle Pakete des Rechners', 'Vorhandene Container einschließlich beendeter Container', 'Nur laufende Prozesse auf anderen Rechnern'], answer: 1, feedback: 'Die Option -a schließt vorhandene, aber nicht laufende Container ein.' },
    ],
    sources: [
      { name: 'Docker Engine-Dokumentation', url: 'https://docs.docker.com/engine/' },
      { name: 'Podman run-Handbuch', url: 'https://docs.podman.io/en/latest/markdown/podman-run.1.html' },
      { name: 'Offizielles Alpine-Container-Image', url: 'https://hub.docker.com/_/alpine' },
    ],
  },
  {
    id: 'virtualisierung',
    title: 'Virtualisierung',
    level: 'Experten',
    description: 'Ordne KVM, QEMU und libvirt ein und plane eine ressourcenschonende Test-VM.',
    sections: [
      { title: 'Ein eigener Gastkernel', text: 'Eine virtuelle Maschine startet einen eigenen Kernel mit virtueller Hardware. QEMU kann Prozessoren und Geräte emulieren. Zusammen mit KVM nutzt es passende Virtualisierungsfunktionen des Hostprozessors für die Ausführung von Gastcode.' },
      { title: 'Werkzeuge richtig zuordnen', text: 'KVM ist im Linux-Kernel verankert. QEMU stellt die virtuelle Maschine bereit. libvirt bietet eine Schnittstelle zur Verwaltung von Gästen, Netzwerken und Speicherpools. virt-manager ist eine grafische Oberfläche, die libvirt verwenden kann.', code: 'lscpu\nls -l /dev/kvm' },
      { title: 'Testumgebung planen', text: 'Plane so viel Gast-RAM und virtuellen Plattenplatz ein, wie das Gastprojekt dokumentiert und der Host sinnvoll bereitstellen kann. VirtIO-Geräte unterstützen bei kompatiblen Gästen eine effiziente Ein- und Ausgabe. Prüfe beim Netzwerkmodus, welche Verbindungen aus dem und in den Gast erlaubt sein sollen.' },
    ],
    task: { title: 'Wähle eine passende Umgebung', text: 'Du willst die Installation eines anderen Linux-Systems einschließlich seines Bootloaders üben. Skizziere, wie du Installationsmedium, virtuellen Datenträger und Netzwerkanbindung einrichten würdest.', expected: 'Eine VM mit eigenem virtuellem Datenträger startet das offizielle Installationsabbild als virtuelles Medium. Ein NAT-Netz kann ausgehenden Zugriff bereitstellen. Ein isoliertes Netz oder keine Anbindung passt für eine rein lokale Übung.' },
    quiz: [
      { prompt: 'Wo ist KVM implementiert?', options: ['Im GTK-Theme', 'Im Linux-Kernel', 'Als Format einer ISO-Datei'], answer: 1, feedback: 'KVM ist ein Kernel-Subsystem für hardwaregestützte Virtualisierung.' },
      { prompt: 'Was stellt QEMU für den Gast bereit?', options: ['Automatisch die echten Benutzerkonten des Hosts', 'Die Softwarelizenz des Gasts', 'Einen virtuellen Rechner mit Geräten'], answer: 2, feedback: 'QEMU modelliert Geräte und stellt zusammen mit passender Beschleunigung virtuelle Hardware bereit.' },
      { prompt: 'Was kann libvirt zentral verwalten?', options: ['Virtuelle Maschinen, Netze und Speicherpools', 'Die Helligkeit aller physischen Monitore', 'Browser-Passwörter aller Nutzer'], answer: 0, feedback: 'libvirt bietet eine einheitliche Verwaltungsschnittstelle für mehrere Virtualisierungsressourcen.' },
    ],
    sources: [
      { name: 'KVM-Kernel-Dokumentation', url: 'https://docs.kernel.org/virt/kvm/index.html' },
      { name: 'QEMU-Systemdokumentation', url: 'https://www.qemu.org/docs/master/system/index.html' },
      { name: 'libvirt-Dokumentation', url: 'https://libvirt.org/docs.html' },
    ],
  },
  {
    id: 'systemadministration',
    title: 'Systemadministration',
    level: 'Experten',
    description: 'Warte ein System mit einer nachvollziehbaren Reihenfolge für Diagnose, Änderung und Wiederherstellung.',
    sections: [
      { title: 'Vor einer Änderung den Ausgangszustand erfassen', text: 'Notiere erwartetes und beobachtetes Verhalten. Prüfe Änderungen seit dem letzten funktionierenden Zustand, verfügbare Ressourcen und Meldungen. Bei systemd liefern die folgenden Befehle einen Überblick über fehlgeschlagene Units, jüngste Warnungen und belegten Speicher.', code: 'systemctl --failed\njournalctl -p warning -b -n 30\ndf -h' },
      { title: 'Änderungen klein und prüfbar halten', text: 'Lege bei Änderungen an der Systemkonfiguration vorher eine geeignete Sicherung an. Prüfe das vorgesehene Konfigurationsformat mit dem Prüfwerkzeug der Anwendung, falls sie eines mitbringt. Halte fest, wie du bei einem fehlgeschlagenen Neustart den früheren Zustand wiederherstellst.' },
      { title: 'Wiederherstellung ausprobieren', text: 'Eine Übung mit getrennten Testverzeichnissen macht sichtbar, welche Dateien eine Sicherung enthält. Vergleiche die wiederhergestellte Datei mit einer bekannten Prüfsumme oder mit cmp. Plane neben Daten auch nötige Zugriffsrechte und Konfigurationen ein.', code: 'mkdir -p admin-uebung/quelle admin-uebung/kopie\nprintf \'Konfiguration der Testumgebung\\n\' > admin-uebung/quelle/notiz.txt\ncp -i admin-uebung/quelle/notiz.txt admin-uebung/kopie/\ncmp admin-uebung/quelle/notiz.txt admin-uebung/kopie/notiz.txt' },
    ],
    task: { title: 'Prüfe eine Sicherungskopie', text: 'Führe den Übungsblock einmal in einem neuen Testverzeichnis aus. Gib direkt nach cmp den Befehl echo $? ein. Erkläre, welche Aussage der Vergleich über den Dateiinhalt macht.', expected: 'Bei übereinstimmenden Dateien gibt cmp in diesem Aufruf nichts aus und liefert Status 0. So ist bestätigt, dass die Inhalte beider Testdateien byteweise übereinstimmen.' },
    quiz: [
      { prompt: 'Was ist ein sinnvoller erster Schritt bei einem plötzlich ausgefallenen Dienst?', options: ['Alle Zugriffsrechte global erweitern', 'Eine beliebige Partition neu formatieren', 'Status und aktuelle Meldungen des betroffenen Dienstes erfassen'], answer: 2, feedback: 'Status und Logs halten beobachtbare Fakten fest und helfen, die Änderung einzugrenzen.' },
      { prompt: 'Welche Option begrenzt journalctl im Beispiel auf den aktuellen Boot?', options: ['-b', '-n', '-p'], answer: 0, feedback: '-b wählt den Startvorgang aus. -n begrenzt die Anzahl und -p filtert nach Priorität.' },
      { prompt: 'Was zeigt ein erfolgreicher cmp-Vergleich zweier Dateien?', options: ['Beide Dateien haben dieselbe Inode-Nummer.', 'Ihre Inhalte stimmen byteweise überein.', 'Beide Dateien liegen auf derselben SSD.'], answer: 1, feedback: 'cmp vergleicht Inhalte. Ort, Eigentümer und weitere Metadaten brauchen gegebenenfalls eigene Prüfungen.' },
    ],
    sources: [{ name: 'journalctl-Handbuch', url: 'https://www.freedesktop.org/software/systemd/man/latest/journalctl.html' }, { name: 'GNU cmp-Referenz bei Debian', url: 'https://manpages.debian.org/stable/diffutils/cmp.1.en.html' }, debian],
  },
  {
    id: 'software-kompilieren',
    title: 'Kompilierung von Software',
    level: 'Experten',
    description: 'Übersetze ein C-Programm lokal und unterscheide Compiler, Linker und Build-System.',
    sections: [
      { title: 'Quellcode und Übersetzung', text: 'Ein Compiler übersetzt Quellcode in Objektcode. Ein Linker verbindet benötigte Objekte und Bibliotheken zu einem ausführbaren Programm. Bei einem einfachen cc-Aufruf steuert der Compiler-Treiber diese Schritte automatisch.' },
      { title: 'Ein Programm lokal erstellen', text: 'Speichere das Beispiel in einem frischen Übungsverzeichnis als hallo.c. Die Funktion puts gibt den Text mit einem abschließenden Zeilenumbruch aus.', code: '#include <stdio.h>\n\nint main(void) {\n    puts("Hallo Linux");\n    return 0;\n}' },
      { title: 'Gezielt bauen und Warnungen lesen', text: 'Der folgende Befehl setzt einen eingerichteten C-Compiler und die Header der C-Bibliothek voraus. -Wall und -Wextra aktivieren verbreitete Warnungen, -o legt die Ausgabedatei fest. Größere Projekte beschreiben Abhängigkeiten und Ziele häufig mit Make, CMake oder Meson.', code: 'cc -Wall -Wextra -o hallo hallo.c\n./hallo' },
    ],
    task: { title: 'Baue dein erstes kleines Programm', text: 'Kompiliere hallo.c im Übungsverzeichnis ohne erhöhte Rechte. Ändere danach den Text im Quellcode, wiederhole den Build und vergleiche die Programmausgabe.', expected: 'Beim ersten Start erscheint Hallo Linux. Nach erfolgreichem Neubau erscheint der angepasste Text. Der Quelltext allein verändert die bereits gebaute Datei nicht.' },
    quiz: [
      { prompt: 'Welche Option legt bei cc den Namen der Ausgabedatei fest?', options: ['-o', '-Wall', '-I'], answer: 0, feedback: '-o folgt im Beispiel der Name hallo.' },
      { prompt: 'Welche Aufgabe hat der Linker?', options: ['Er listet USB-Geräte.', 'Er verbindet Objektdateien und benötigte Bibliotheken.', 'Er startet die grafische Sitzung.'], answer: 1, feedback: 'Der Linker löst Verweise auf Symbole auf und erzeugt das vorgesehene Ergebnis aus Objektcode.' },
      { prompt: 'Wie führst du die gebaute Datei hallo aus dem aktuellen Verzeichnis eindeutig aus?', options: ['cat hallo.c', 'cc --version', './hallo'], answer: 2, feedback: './hallo adressiert die ausführbare Datei über ihren relativen Pfad.' },
    ],
    sources: [{ name: 'GCC-Handbuch', url: 'https://gcc.gnu.org/onlinedocs/gcc/' }, { name: 'GNU Make-Referenz bei Debian', url: 'https://manpages.debian.org/stable/make/make.1.en.html' }],
  },
  {
    id: 'linux-hardening',
    title: 'Linux-Hardening',
    level: 'Experten',
    description: 'Verringere die Angriffsfläche eines eigenen Systems durch Updates, passende Rechte und klare Freigaben.',
    sections: [
      { title: 'Wartung und erreichbare Dienste', text: 'Verwende einen unterstützten Release und prüfe Sicherheitshinweise deiner Distribution. Inventarisiere die Netzwerkdienste deines Systems. Bei der Bewertung zählt, welche Schnittstellen ein Dienst nutzt und wie der Netzwerkzugriff eingeschränkt ist.', code: 'ss -ltn\nss -lun' },
      { title: 'Anwendungen mit gezielten Rechten ausführen', text: 'Verwende für Dienste, die es unterstützen, eigene Konten und gib diesen nur die vorgesehenen Dateien frei. SELinux und AppArmor prüfen zusätzliche Regeln. Dokumentiere die benötigten Zugriffe und teste Dienstfunktion und Diagnose nach Änderungen.' },
      { title: 'Schutzmaßnahmen ablesen', text: 'Auf einem systemd-System kann systemd-analyze security Einstellungen einer Dienst-Unit hinsichtlich ausgewählter Schutzmechanismen auswerten. Die Ausgabe hängt von Unit und systemd-Version ab. Verwende sie als Hinweis auf konkrete Richtlinien wie PrivateTmp oder ProtectSystem.', code: 'systemd-analyze security --no-pager' },
    ],
    task: { title: 'Inventarisiere lokale Listening-Adressen', text: 'Nutze ss -ltn auf einem eigenen Testsystem. Notiere, ob eine aufgeführte Adresse eine Loopback-Adresse oder eine Bindung an weitere Schnittstellen ist. Verwende das Ergebnis als Grundlage für die Prüfung der vorgesehenen Freigaben.', expected: '127.0.0.1 und ::1 bezeichnen Loopback. 0.0.0.0 bindet an alle lokalen IPv4-Adressen. Ob eine Verbindung von außen ankommt, hängt zusätzlich vom Netzwerkpfad und den Filterregeln ab.' },
    quiz: [
      { prompt: 'Was beschreibt das Prinzip der geringsten Rechte?', options: ['Alle Dienste teilen ein Administratorkonto.', 'Ein Prozess erhält die Rechte, die er für seine Aufgabe benötigt.', 'Jeder Prozess bekommt dieselbe Firewall-Regel.'], answer: 1, feedback: 'Begrenzte Rechte verringern die Auswirkungen von Programmfehlern und unerwünschten Zugriffen.' },
      { prompt: 'Was bedeutet die Listening-Adresse 127.0.0.1?', options: ['Der Dienst bindet an die lokale IPv4-Loopback-Adresse.', 'Der Dienst ist direkt an jede IPv4-Schnittstelle gebunden.', 'Der Dienst nutzt ausschließlich IPv6.'], answer: 0, feedback: 'Die IPv4-Loopback-Adresse steht für Kommunikation innerhalb desselben Systems.' },
      { prompt: 'Was prüft systemd-analyze security bei einer Dienst-Unit?', options: ['Die Anzahl ihrer Grafikkarten', 'Die Lizenz jedes Programmpakets', 'Erfasste Schutz- und Isolationseinstellungen der Unit'], answer: 2, feedback: 'Das Werkzeug bewertet bestimmte Einstellungen der Unit. Die Anwendung und ihre vorgesehenen Freigaben gehören ebenfalls zur Sicherheitsprüfung.' },
    ],
    sources: [{ name: 'Ubuntu-Sicherheitsdokumentation', url: 'https://documentation.ubuntu.com/security/' }, { name: 'systemd-analyze-Handbuch', url: 'https://www.freedesktop.org/software/systemd/man/latest/systemd-analyze.html' }, { name: 'Fedora-Dokumentation zu SELinux', url: 'https://docs.fedoraproject.org/en-US/quick-docs/selinux-getting-started/' }],
  },
]
