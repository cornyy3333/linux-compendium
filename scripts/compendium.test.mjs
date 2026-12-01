import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { distros, distroById } from '../src/data/distros.ts';
import { commands, searchableCommands } from '../src/data/commands.ts';
import { categories } from '../src/data/command-types.ts';
import { lessons } from '../src/data/academy.ts';
import { glossary } from '../src/data/glossary.ts';
import { desktops } from '../src/data/desktops.ts';
import { distroMedia } from '../src/data/media.ts';
import { issues } from '../src/data/troubleshooting.ts';
import { recommend } from '../src/data/finder.ts';
import { packagesFor, translatePackage } from '../src/data/packages.ts';
import { completions, runLine, simProfiles, startSimulation, taskStatus } from '../src/data/shell.ts';
import { updateFilter } from '../src/navigation.ts';

test('50 vollständige, eindeutig adressierbare Profile und sichere Archivkennzeichnung', () => {
  assert.equal(distros.length, 50);
  assert.equal(distroById.size, 50);
  for (const distro of distros) {
    assert.ok(distro.tagline && distro.history && distro.maintainer && distro.requirements, distro.name);
    assert.ok(distro.site.startsWith('http') && distro.docs.startsWith('http') && distro.statusUrl.startsWith('http'), distro.name);
    assert.ok(distro.install.length >= 5 && distro.commands.length >= 3 && distro.issues.length >= 2, distro.name);
    assert.ok(distro.advantages.length && distro.limitations.length && distro.useCases.length, distro.name);
    assert.equal(Boolean(distro.download), distro.status === 'Aktiv', distro.name);
    const parents = new Set([distro.id]);
    let parent = distro.parent;
    while (parent) {
      assert.ok(distroById.has(parent), 'Fehlender Vorgänger ' + parent);
      assert.ok(!parents.has(parent), 'Zyklus für ' + distro.name);
      parents.add(parent);
      parent = distroById.get(parent).parent;
    }
  }
  assert.equal(distroById.get('arcolinux').status, 'Eingestellt');
});

test('Befehlsbibliothek mit mindestens 300 unterschiedlichen Beispielen und 21 Kategorien', () => {
  const distinct = new Set(commands.map(command => command.code));
  assert.ok(distinct.size >= 300);
  assert.deepEqual(new Set(commands.map(command => command.category)), new Set(categories));
  assert.ok(searchableCommands.length > commands.length);
  assert.ok(commands.every(command => command.explanation && Array.isArray(command.parameters)));
});

test('Paketverwaltung passt sich an Distribution und Systemmodell an', () => {
  assert.equal(translatePackage('sudo apt install firefox', 'pacman').output, 'sudo pacman -S firefox');
  assert.equal(translatePackage('sudo apt install firefox', 'dnf').output, 'sudo dnf install firefox');
  assert.equal(translatePackage('sudo apt install firefox', 'zypper').output, 'sudo zypper install MozillaFirefox');
  assert.equal(translatePackage('sudo dnf install firefox', 'apt').output, 'sudo apt install firefox-esr');
  assert.equal(translatePackage('sudo dnf install firefox', 'apt', 'ubuntu').output, 'sudo apt install firefox');
  assert.equal(translatePackage('sudo apt install firefox', 'flatpak').output, 'flatpak install --user flathub org.mozilla.firefox');
  assert.ok(translatePackage('sudo apt install firefox git', 'dnf').error);
  assert.ok(translatePackage('sudo apt install firefox', 'pkgtools').error);
  assert.ok(packagesFor(distroById.get('opensuse-tumbleweed')).some(c => c.code === 'sudo zypper dup'));
  assert.ok(!packagesFor(distroById.get('opensuse-tumbleweed')).some(c => c.code === 'sudo zypper update'));
  assert.ok(packagesFor(distroById.get('bazzite')).some(c => c.packageManager === 'flatpak'));
  assert.deepEqual(packagesFor(distroById.get('arcolinux')), []);
});

test('schnelle Filteränderungen erhalten die neueste Auswahl aus der Browseradresse', () => {
  globalThis.window = { location: { search: '?distro=debian&befehl=apt' } };
  try {
    const withQuery = updateFilter('q', 'firefox-esr', 'befehl');
    assert.equal(withQuery.get('distro'), 'debian');
    assert.equal(withQuery.get('q'), 'firefox-esr');
    assert.ok(!withQuery.has('befehl'));
    window.location.search = '?' + withQuery;
    assert.equal(updateFilter('kategorie', 'Paketverwaltung').get('q'), 'firefox-esr');
  } finally {
    delete globalThis.window;
  }
});

test('alle Academy-Kapitel, Wissensfragen, Begriffe und Grafiken sind vorhanden', () => {
  assert.equal(new Set(lessons.map(l => l.id)).size, 23);
  assert.ok(lessons.every(l => l.sections.length >= 3 && l.task.expected && l.quiz.length >= 3 && l.sources.length));
  for (const lesson of lessons) for (const q of lesson.quiz) assert.ok(q.answer >= 0 && q.answer < q.options.length && q.feedback);
  assert.ok(new Set(glossary.map(e => e.term)).size >= 150);
  assert.equal(desktops.length, 14);
  assert.ok(issues.length >= 12);
  for (const media of [...distros.map(d => distroMedia[d.id]), ...desktops.map(d => d.media)]) {
    assert.ok(media.screenshot && media.screenshotSource && media.screenshotLicense);
    assert.ok(existsSync('public' + media.screenshot), media.screenshot);
    if (media.logo) assert.ok(existsSync('public' + media.logo) && media.logoSource && media.logoLicense, media.logo);
  }
});

test('Shell bietet Dateien, Navigation, Umleitung, Vorschläge und Aufgabenprüfung', () => {
  let state = startSimulation();
  const run = command => {
    const result = runLine(state, command);
    assert.ok(!result.error, result.output);
    state = result.state;
    return result;
  };
  assert.equal(run('pwd').output, '/home/gast');
  assert.ok(run('ls -a').output.includes('.profile'));
  run('mkdir -p labor');
  run('cd labor');
  assert.deepEqual(completions(state, 'c').items, ['cat', 'cd', 'clear', 'cp']);
  run('echo "Hallo Linux" > notiz.txt');
  assert.equal(run('cat notiz.txt').output, 'Hallo Linux');
  run('cp notiz.txt kopie.txt');
  run('touch dritte.txt');
  run('mv dritte.txt tmp.txt');
  assert.ok(run('ls').output.includes('tmp.txt'));
  run('rm tmp.txt');
  assert.ok(!run('ls').output.includes('tmp.txt'));
  assert.deepEqual(completions(state, 'cat no').items, ['notiz.txt']);
  assert.equal(run('sudo apt install git').output, 'Installiert: git (Simulation)');
  assert.ok(taskStatus(state).every(task => task.done));
  assert.equal(run('clear').clear, true);
  assert.ok(state.history.includes('mv dritte.txt tmp.txt'));
});

test('simulierte Verwaltungsaktionen bleiben lokal und geschützte Dateien bleiben erhalten', () => {
  let state = startSimulation();
  assert.ok(runLine(state, 'rm -rf /').error);
  assert.ok(runLine(state, 'sudo rm /etc/os-release').error);
  assert.ok(runLine(state, 'sudo apt install unbekannt').error);
  assert.ok(runLine(state, 'apt install git').error);
  assert.ok(runLine(state, 'echo test | cat').error);
  assert.ok(runLine(state, 'mv ~ /tmp').error);
  state = runLine(state, 'echo "<script>alert(1)</script>" > test.txt').state;
  assert.equal(runLine(state, 'cat test.txt').output, '<script>alert(1)</script>');
  for (const profile of simProfiles) {
    const simulated = runLine(startSimulation(profile), profile.install);
    assert.ok(!simulated.error, simulated.output);
    assert.ok(taskStatus(simulated.state).at(-1).done, profile.name);
  }
});

test('Finder gibt drei begründete Empfehlungen und berücksichtigt Hardware', () => {
  for (const hardware of ['pc', 'old', 'x86', 'handheld', 'pi']) {
    const result = recommend(distros, { experience: 'new', hardware, memory: 'medium', gaming: 'no', school: 'yes', code: 'some', privacy: 'standard', custom: 'little', stable: 'yes', updates: 'fixed', terminal: 'no' });
    assert.equal(result.length, 3);
    assert.ok(result.every(r => r.distro.status === 'Aktiv' && r.reasons.length > 0));
    if (hardware === 'pi') assert.equal(result[0].distro.id, 'raspberry-pi-os');
    if (hardware === 'x86') assert.ok(result.every(r => ['antix', 'puppy-linux', 'tiny-core-linux', 'slackware'].includes(r.distro.id)));
  }
});

test('roadmap and history link to existing lessons, commands and distribution profiles', async () => {
  const { roadmap, timeline } = await import('../src/data/learning.ts');
  assert.equal(new Set(roadmap.map(topic => topic.id)).size, 10);
  for (const topic of roadmap) {
    for (const id of topic.lessons) assert.ok(lessons.some(lesson => lesson.id === id), id);
    for (const command of topic.commands) assert.ok(searchableCommands.some(entry => entry.code.includes(command)), command);
  }
  for (const event of timeline) {
    assert.ok(event.url.startsWith('https://'));
    if (event.distro) assert.ok(distroById.has(event.distro), event.distro);
  }
});

test('terminal reports successful commands and supports fetch aliases and hidden commands', () => {
  const state = startSimulation();
  assert.equal(runLine(state, 'neofetch').output, runLine(state, 'fastfetch').output);
  assert.equal(runLine(state, 'sudo whoami').command, 'whoami');
  assert.equal(runLine(state, 'clear').command, 'clear');
  assert.equal(runLine(state, 'missing-command').command, undefined);
  assert.match(runLine(state, 'tux').output, /o_o/);
  assert.doesNotMatch(runLine(state, 'help').output, /make-me-a-sandwich|\btux\b/);
});
