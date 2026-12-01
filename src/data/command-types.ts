import type { Difficulty } from './distro-types';

export const categories = [
  'Grundlagen', 'Dateien und Ordner', 'Paketverwaltung', 'Systemverwaltung',
  'Benutzerverwaltung', 'Dateiberechtigungen', 'Netzwerk', 'WLAN', 'Hardware',
  'Prozesse', 'Speicherplatz', 'Systeminformationen', 'Dienste', 'Logs',
  'Fehlersuche', 'Git', 'Programmierung', 'Gaming', 'Desktopumgebungen',
  'Backup und Wiederherstellung', 'Shell-Scripting',
] as const;
export type Category = typeof categories[number];

export interface CommandOptions {
  example?: string;
  prerequisites?: string;
  support?: string[];
  requires?: string;
  root?: boolean;
  level?: Difficulty;
  risk?: string;
  source?: string;
}
export interface CommandEntry extends CommandOptions {
  category: Category;
  code: string;
  explanation: string;
  parameters: string[];
}
export function command(category: Category, code: string, explanation: string, parameters: string[], options: CommandOptions = {}): CommandEntry {
  return { category, code, explanation, parameters, ...options };
}
