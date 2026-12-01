import { commandsA } from './commands-a';
import { commandsB } from './commands-b';
import { distroPackageEntries, packageEntries } from './packages';
import { distros } from './distros';

export const commands = [...commandsA, ...commandsB, ...packageEntries];
export const searchableCommands = [
  ...commands, ...distros.flatMap(distro => distroPackageEntries(distro)),
];
