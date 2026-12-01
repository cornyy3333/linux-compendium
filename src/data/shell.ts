export type SimProfile = { id: string; name: string; hostname: string; manager: string; desktop: string; install: string };

export const simProfiles: SimProfile[] = [
  { id: 'ubuntu', name: 'Ubuntu', hostname: 'ubuntu', manager: 'apt', desktop: 'GNOME', install: 'sudo apt install git' },
  { id: 'debian', name: 'Debian', hostname: 'debian', manager: 'apt', desktop: 'GNOME', install: 'sudo apt install git' },
  { id: 'arch-linux', name: 'Arch Linux', hostname: 'arch', manager: 'pacman', desktop: 'KDE Plasma', install: 'sudo pacman -S git' },
  { id: 'fedora', name: 'Fedora', hostname: 'fedora', manager: 'dnf', desktop: 'GNOME', install: 'sudo dnf install git' },
  { id: 'opensuse-tumbleweed', name: 'openSUSE Tumbleweed', hostname: 'tumbleweed', manager: 'zypper', desktop: 'KDE Plasma', install: 'sudo zypper install git' },
  { id: 'alpine-linux', name: 'Alpine Linux', hostname: 'alpine', manager: 'apk', desktop: 'keine', install: 'doas apk add git' },
  { id: 'void-linux', name: 'Void Linux', hostname: 'void', manager: 'xbps-install', desktop: 'XFCE', install: 'sudo xbps-install -S git' },
  { id: 'gentoo', name: 'Gentoo', hostname: 'gentoo', manager: 'emerge', desktop: 'keine', install: 'sudo emerge --ask dev-vcs/git' },
  { id: 'nixos', name: 'NixOS', hostname: 'nixos', manager: 'nix', desktop: 'KDE Plasma', install: 'nix profile install nixpkgs#git' },
  { id: 'bazzite', name: 'Bazzite', hostname: 'bazzite', manager: 'flatpak', desktop: 'KDE Plasma', install: 'flatpak install --user flathub org.mozilla.firefox' },
];
const packageNames = ['git', 'curl', 'nano', 'htop', 'fastfetch', 'python3', 'firefox', 'firefox-esr', 'MozillaFirefox', 'org.mozilla.firefox'];
const standard = ['ls', 'cd', 'pwd', 'mkdir', 'touch', 'cat', 'echo', 'cp', 'mv', 'rm', 'clear', 'whoami', 'hostname', 'neofetch', 'fastfetch', 'help', 'history', 'uname', 'rmdir', 'head', 'wc', 'tree', 'sudo', 'doas'];
const HOME = '/home/gast';
type FileNode = { type: 'dir' } | { type: 'file'; text: string };
export type SimState = {
  profile: SimProfile;
  cwd: string;
  files: Record<string, FileNode>;
  packages: string[];
  history: string[];
};
type Result = { state: SimState; output?: string; error?: boolean; clear?: boolean; command?: string };

export function startSimulation(profile = simProfiles[0]): SimState {
  return {
    profile, cwd: HOME, packages: ['bash', 'coreutils', 'fastfetch'], history: [],
    files: {
      '/': { type: 'dir' }, '/home': { type: 'dir' }, [HOME]: { type: 'dir' },
      [HOME + '/Desktop']: { type: 'dir' }, [HOME + '/Dokumente']: { type: 'dir' },
      [HOME + '/Downloads']: { type: 'dir' }, [HOME + '/.profile']: { type: 'file', text: '# Profil von gast\n' },
      [HOME + '/willkommen.txt']: { type: 'file', text: 'Willkommen im Linux Compendium.\nMit help findest du die verfügbaren Befehle.\n' },
      '/etc': { type: 'dir' }, '/etc/hostname': { type: 'file', text: profile.hostname + '\n' },
      '/etc/os-release': { type: 'file', text: 'NAME="' + profile.name + '"\nPRETTY_NAME="' + profile.name + ' (Simulation)"\nID=' + profile.id + '\n' },
      '/tmp': { type: 'dir' }, '/var': { type: 'dir' }, '/var/log': { type: 'dir' },
    },
  };
}
function pathFor(base: string, input: string) {
  const expanded = input === '~' || input.startsWith('~/') ? HOME + input.slice(1) : input;
  const path = (expanded.startsWith('/') ? expanded : base + '/' + expanded).split('/');
  const parts: string[] = [];
  for (const name of path) {
    if (name === '..') parts.pop();
    else if (name !== '.' && name) parts.push(name);
  }
  return '/' + parts.join('/');
}
const dirFor = (path: string) => path.slice(0, path.lastIndexOf('/')) || '/';
const nameFor = (path: string) => path.slice(path.lastIndexOf('/') + 1);
const within = (path: string, dir: string) => path === dir || path.startsWith(dir === '/' ? '/' : dir + '/');
export const promptFor = (state: SimState) => 'gast@' + state.profile.hostname + ':' + (within(state.cwd, HOME) ? '~' + state.cwd.slice(HOME.length) : state.cwd) + '$';

function tokenize(source: string) {
  const tokens: string[] = [];
  let value = '';
  let quote = '';
  let started = false;
  let redirect = -1;
  const push = () => {
    if (started) tokens.push(value);
    value = '';
    started = false;
  };
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '\\' && quote !== "'") {
      if (i === source.length - 1) throw Error('Unvollständige Eingabe nach Backslash');
      value += source[++i];
      started = true;
    } else if (quote) {
      if (char === quote) quote = ''; else value += char;
    } else if (char === '"' || char === "'") {
      quote = char;
      started = true;
    } else if (/\s/.test(char)) push();
    else if (char === '>') {
      if (redirect !== -1) throw Error('Nur eine Ausgabeumleitung pro Eingabe');
      push();
      redirect = tokens.length;
      tokens.push(source[i + 1] === '>' ? source[i++] + '>' : '>');
    } else if ('|;&<'.includes(char)) throw Error('Operator in dieser Simulation nicht verfügbar: ' + char);
    else {
      value += char;
      started = true;
    }
  }
  if (quote) throw Error('Fehlendes schließendes Anführungszeichen');
  push();
  return { tokens, redirect };
}

function splitFlags(args: string[]) {
  const flags: string[] = [];
  const values: string[] = [];
  let options = true;
  for (const arg of args) {
    if (options && arg === '--') options = false;
    else if (options && arg.startsWith('--') && arg.length > 2) flags.push(arg.slice(2));
    else if (options && arg.startsWith('-') && arg.length > 1) flags.push(...arg.slice(1));
    else values.push(arg);
  }
  return { flags, values };
}

function commandsFor(profile: SimProfile) {
  return [...standard, profile.manager, ...(profile.manager === 'apt' ? ['apt-get'] : []), ...(profile.manager === 'xbps-install' ? ['xbps-query', 'xbps-remove'] : []), ...(profile.manager === 'emerge' ? ['qlist'] : [])];
}

function runPackage(state: SimState, cmd: string, args: string[], elevated: boolean) {
  const manager = state.profile.manager;
  const argument = args.join(' ');
  const install = /^(install |add |-S |--ask |profile (install|add) )/.test(argument)
    || (cmd === 'emerge' && /^[a-z0-9]/.test(argument))
    || (cmd === 'xbps-install' && !!args.length && !args[0].startsWith('-'));
  const remove = /^(remove |del |-R |uninstall |profile remove )/.test(argument) || cmd === 'xbps-remove';
  const update = /^(update|upgrade|dup|-Syu|-Su|-U|profile upgrade)( |$)/.test(argument);
  const listing = /^(list|-Q|-l|info|status|profile list)( |$)/.test(argument) || cmd === 'qlist';
  const search = /^(search|find|-Ss|-Rs)( |$)/.test(argument);
  if (listing) return state.packages.join('\n');
  if (search) {
    const query = args.at(-1) || '';
    return packageNames.filter(name => name.includes(query)).join('\n') || 'Keine Treffer in den Übungsquellen.';
  }
  if (!install && !remove && !update) throw Error('Unbekannte Paketaktion. Beispiel: ' + state.profile.install);
  if (!['nix', 'flatpak'].includes(manager) && !elevated) throw Error('Für diese simulierte Paketaktion werden Root-Rechte benötigt');
  if (update) return 'Paketquellen geprüft. Alle simulierten Pakete sind aktuell.';
  const packageName = args.at(-1)?.replace(/^.*[/#]/, '') || '';
  if (remove && !state.packages.includes(packageName)) throw Error('Paket ist nicht installiert: ' + packageName);
  if (install && !packageNames.includes(packageName)) throw Error('Paket in den Übungsquellen nicht gefunden: ' + packageName);
  state.packages = install ? [...new Set([...state.packages, packageName])] : state.packages.filter(n => n !== packageName);
  return (install ? 'Installiert: ' : 'Entfernt: ') + packageName + ' (Simulation)';
}

export function runLine(state: SimState, line: string): Result {
  if (!line.trim()) return { state };
  const history = [...state.history, line].slice(-300);
  const next = { ...state, files: { ...state.files }, history };
  let name = 'bash';
  try {
    const { tokens, redirect } = tokenize(line);
    const pipeType = redirect < 0 ? '' : tokens[redirect];
    const target = redirect < 0 ? '' : tokens[redirect + 1];
    if (pipeType && (tokens.length !== redirect + 2 || !target)) throw Error('Syntaxfehler bei der Ausgabeumleitung');
    const words = redirect < 0 ? tokens : tokens.slice(0, redirect);
    const elevated = words[0] === 'sudo' || words[0] === 'doas';
    if (elevated) words.shift();
    const [command, ...args] = words;
    name = command || 'bash';
    if (!command) throw Error('Befehl fehlt');
    let output = '';
    const get = (input: string) => pathFor(next.cwd, input);
    const { flags, values } = splitFlags(args);
    const compatible = (...allowed: string[]) => {
      const invalid = flags.find(flag => !allowed.includes(flag));
      if (invalid) throw Error('Option nicht verfügbar: ' + invalid);
    };
    const isDir = (path: string) => next.files[path]?.type === 'dir';
    const mustExist = (path: string) => {
      const node = next.files[path];
      if (!node) throw Error(path + ': Datei oder Verzeichnis nicht gefunden');
      return node;
    };
    const requireValue = (value?: string) => {
      if (!value) throw Error('Datei- oder Verzeichnisoperand fehlt');
      return value;
    };
    const writable = (path: string) => {
      if (!within(path, HOME) && !within(path, '/tmp')) throw Error(path + ': Übungsdateisystem an diesem Ort schreibgeschützt');
    };
    const ensureParent = (path: string) => {
      if (!isDir(dirFor(path))) throw Error(dirFor(path) + ': kein Verzeichnis');
    };
    const allChildren = (path: string) => Object.keys(next.files).filter(p => within(p, path));
    const descendants = (path: string) => Object.keys(next.files).filter(p => p !== path && dirFor(p) === path).sort();
    const makeDir = (path: string, parents: boolean) => {
      if (isDir(path) && parents) return;
      if (next.files[path]) throw Error(path + ': existiert bereits');
      if (parents && !next.files[dirFor(path)]) makeDir(dirFor(path), parents);
      writable(path);
      ensureParent(path);
      next.files[path] = { type: 'dir' };
    };
    const appendOrWrite = (path: string, text: string, append = false) => {
      writable(path);
      ensureParent(path);
      const node = next.files[path];
      if (node?.type === 'dir') throw Error(path + ': ist ein Verzeichnis');
      next.files[path] = { type: 'file', text: (append && node?.type === 'file' ? node.text : '') + text };
    };

    if (!standard.includes(command) && commandsFor(next.profile).includes(command)) output = runPackage(next, command, args, elevated);
    else switch (command) {
      case 'help': output = 'Verfügbare Befehle\n' + commandsFor(next.profile).join('  ') + '\n\nPaketbeispiel: ' + next.profile.install + '\nTAB ergänzt Befehle und Pfade. Pfeiltasten öffnen den Verlauf. > und >> schreiben in Übungsdateien.'; break;
      case 'pwd': output = next.cwd; break;
      case 'cd': {
        const path = get(args[0] || HOME);
        if (mustExist(path).type !== 'dir') throw Error(path + ': kein Verzeichnis');
        if (args.length > 1) throw Error('Zu viele Argumente');
        next.cwd = path; break;
      }
      case 'ls': {
        compatible('a', 'l', 'h', 'all', 'd');
        const long = flags.includes('l');
        const all = flags.includes('a') || flags.includes('all');
        const paths = (values.length ? values : ['.']).map(get);
        output = paths.map(path => {
          const node = mustExist(path);
          let display = isDir(path) && !flags.includes('d') ? descendants(path).map(nameFor) : [nameFor(path) || '/'];
          if (isDir(path) && !flags.includes('d')) display = all ? ['.', '..', ...display] : display.filter(file => !file.startsWith('.'));
          return long ? display.map(file => {
            const child = node.type === 'dir' && !flags.includes('d') ? get(path + '/' + file) : path;
            const entry = next.files[child];
            return (entry?.type === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--') + '  gast gast  ' + String(entry?.type === 'file' ? entry.text.length : 0).padStart(4) + '  ' + file;
          }).join('\n') : display.join('  ');
        }).join('\n');
        break;
      }
      case 'mkdir':
        compatible('p', 'parents'); requireValue(values[0]);
        for (const value of values) makeDir(get(value), flags.length > 0);
        break;
      case 'touch':
        compatible(); requireValue(values[0]);
        for (const value of values) {
          const path = get(value);
          writable(path);
          if (!next.files[path]) appendOrWrite(path, '');
        }
        break;
      case 'cat':
      case 'head':
      case 'wc': {
        const paths = command === 'head' && args[0] === '-n' ? args.slice(2) : values;
        requireValue(paths[0]);
        output = paths.map(file => {
          const path = get(file);
          const node = mustExist(path);
          if (node.type === 'dir') throw Error(path + ': ist ein Verzeichnis');
          if (command === 'head') {
            const length = args[0] === '-n' ? Number(args[1]) : 10;
            if (!Number.isInteger(length) || length < 0) throw Error('Ungültige Zeilenanzahl');
            return node.text.split('\n').slice(0, length).join('\n');
          }
          if (command === 'wc') {
            compatible('l', 'w', 'c');
            const lines = (node.text.match(/\n/g) || []).length;
            const words = node.text.trim().split(/\s+/).filter(Boolean).length;
            const bytes = new TextEncoder().encode(node.text).length;
            return [(!flags.length || flags.includes('l')) && lines, (!flags.length || flags.includes('w')) && words, (!flags.length || flags.includes('c')) && bytes].filter(n => n !== false).join('  ') + ' ' + file;
          }
          return node.text;
        }).join(command === 'cat' ? '' : '\n');
        break;
      }
      case 'echo': output = (args[0] === '-n' ? args.slice(1) : args).join(' '); break;
      case 'cp':
      case 'mv': {
        compatible(...(command === 'cp' ? ['r', 'R', 'recursive', 'n', 'no-clobber'] : ['n', 'no-clobber']));
        if (values.length !== 2) throw Error('Quelle und Ziel angeben');
        const source = get(values[0]);
        const node = mustExist(source);
        let targetPath = get(values[1]);
        if (isDir(targetPath)) targetPath = pathFor(targetPath, nameFor(source));
        if (source === targetPath || within(targetPath, source)) throw Error('Quelle und Ziel überschneiden sich');
        writable(targetPath);
        ensureParent(targetPath);
        if (node.type === 'dir' && command === 'cp' && !flags.some(flag => ['r', 'R', 'recursive'].includes(flag))) throw Error('Verzeichnis ausgelassen. Verwende cp -r');
        if (command === 'mv') {
          writable(source);
          if (source === HOME || source === '/tmp') throw Error(source + ': Übungswurzel geschützt');
        }
        if (next.files[targetPath] && flags.some(flag => ['n', 'no-clobber'].includes(flag))) break;
        if (isDir(targetPath) || (node.type === 'dir' && next.files[targetPath])) throw Error(targetPath + ': Ziel existiert');
        for (const p of allChildren(source)) {
          next.files[targetPath + p.slice(source.length)] = next.files[p];
          if (command === 'mv') delete next.files[p];
        }
        if (command === 'mv' && within(next.cwd, source)) next.cwd = targetPath + next.cwd.slice(source.length);
        break;
      }
      case 'rm':
      case 'rmdir': {
        compatible(...(command === 'rm' ? ['r', 'R', 'f', 'force', 'recursive'] : []));
        requireValue(values[0]);
        const recursive = flags.some(flag => ['r', 'R', 'recursive'].includes(flag));
        for (const filename of values) {
          const path = get(filename);
          writable(path);
          if (path === HOME || path === '/tmp' || within(next.cwd, path)) throw Error(path + ': Arbeitsverzeichnis oder Übungswurzel geschützt');
          if (!next.files[path] && (flags.includes('f') || flags.includes('force'))) continue;
          const node = mustExist(path);
          if (command === 'rmdir' && (node.type !== 'dir' || descendants(path).length)) throw Error(path + ': kein leeres Verzeichnis');
          if (command === 'rm' && node.type === 'dir' && !recursive) throw Error(path + ': ist ein Verzeichnis');
          for (const child of allChildren(path)) delete next.files[child];
        }
        break;
      }
      case 'clear': return { state: next, clear: true, command };
      case 'whoami': output = elevated ? 'root' : 'gast'; break;
      case 'hostname': output = next.profile.hostname; break;
      case 'uname': output = flags.includes('a') ? 'Linux ' + next.profile.hostname + ' 6.12.0-sim x86_64 GNU/Linux' : flags.includes('m') ? 'x86_64' : flags.includes('r') ? '6.12.0-sim' : 'Linux'; break;
      case 'tux': output = ['   .--.', '  |o_o |', '  |:_/ |', ' //   \\ \\', '(|     | )', '/\\_   _/\\', '\\___)=(___/'].join('\n'); break;
      case 'make-me-a-sandwich': output = elevated ? 'Okay.' : 'What? Make it yourself.'; break;
      case 'neofetch':
      case 'fastfetch': output = 'gast@' + next.profile.hostname + '\n────────────────\nOS: ' + next.profile.name + ' x86_64\nKernel: 6.12.0-sim\nShell: bash\nDesktop: ' + next.profile.desktop + '\nPakete: ' + next.packages.length + ' (' + next.profile.manager + ')\nRAM: 8 GiB (virtuell)'; break;
      case 'history': output = next.history.map((command, i) => String(i + 1).padStart(3) + '  ' + command).join('\n'); break;
      case 'tree': {
        const root = get(values[0] || '.');
        mustExist(root);
        const branch = (path: string, pad = ''): string[] => {
          const children = descendants(path).filter(p => !nameFor(p).startsWith('.'));
          return children.flatMap((p, i) => {
            const last = i === children.length - 1;
            return [pad + (last ? '└── ' : '├── ') + nameFor(p), ...branch(p, pad + (last ? '    ' : '│   '))];
          });
        };
        output = [root, ...branch(root)].join('\n'); break;
      }
      default: throw Error('Befehl nicht gefunden');
    }
    if (pipeType) {
      const lineEnding = (command === 'echo' && args[0] === '-n') || command === 'cat' ? '' : '\n';
      appendOrWrite(get(target), output + lineEnding, pipeType === '>>');
      output = '';
    }
    return { state: next, command, output: output.replace(/\n$/, '') };
  } catch (error) {
    return { state: { ...state, history }, output: name + ': ' + (error instanceof Error ? error.message : String(error)), error: true };
  }
}

export function completions(state: SimState, line: string) {
  const trimmed = line.trimStart();
  const match = trimmed.match(/(?:^|\s)([^\s]*)$/);
  const partial = match?.[1] || '';
  const prefix = line.slice(0, line.length - partial.length);
  if (/['"]/.test(partial)) return { prefix, items: [] };
  if (!prefix.trim() || /^(sudo|doas)\s+$/.test(prefix.trimStart())) {
    return { prefix, items: commandsFor(state.profile).filter(cmd => cmd.startsWith(partial)).sort() };
  }
  const directoryPart = partial.slice(0, partial.lastIndexOf('/') + 1);
  const directory = pathFor(state.cwd, directoryPart || '.');
  const name = partial.slice(directoryPart.length);
  const files = Object.entries(state.files).filter(([path]) => path !== '/' && dirFor(path) === directory && nameFor(path).startsWith(name) && (!nameFor(path).startsWith('.') || name.startsWith('.')));
  const items = files.map(([path, node]) => directoryPart + nameFor(path) + (node.type === 'dir' ? '/' : ''));
  const first = trimmed.replace(/^(?:sudo|doas)\s+/, '').split(/\s/)[0];
  if (commandsFor(state.profile).includes(first) && !standard.includes(first) && !directoryPart) {
    items.push(...packageNames.filter(packageName => packageName.startsWith(name)));
  }
  return { prefix, items: [...new Set(items)].sort() };
}

export function taskStatus(state: SimState) {
  const note = state.files[HOME + '/labor/notiz.txt'];
  const copy = state.files[HOME + '/labor/kopie.txt'];
  return [
    { id: 'directory', title: 'Arbeitsordner erstellen', goal: 'Erstelle in deinem Home-Verzeichnis den Ordner labor.', hint: 'mkdir ~/labor', done: state.files[HOME + '/labor']?.type === 'dir' },
    { id: 'note', title: 'Notiz schreiben', goal: 'Schreibe Hallo Linux in die Datei labor/notiz.txt.', hint: 'echo "Hallo Linux" > ~/labor/notiz.txt', done: note?.type === 'file' && note.text.trim() === 'Hallo Linux' },
    { id: 'copy', title: 'Sicherung anlegen', goal: 'Kopiere deine Notiz nach labor/kopie.txt.', hint: 'cp ~/labor/notiz.txt ~/labor/kopie.txt', done: copy?.type === 'file' && copy.text.trim() === 'Hallo Linux' },
    { id: 'package', title: 'Paket installieren', goal: state.profile.manager === 'flatpak' ? 'Installiere den simulierten Firefox-Flatpak.' : 'Installiere das simulierte Paket Git.', hint: state.profile.install, done: state.packages.includes(state.profile.manager === 'flatpak' ? 'org.mozilla.firefox' : 'git') },
  ];
}
