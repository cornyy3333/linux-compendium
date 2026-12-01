import { distrosA } from './distros-a';
import { distrosB } from './distros-b';

export const distros = [...distrosA, ...distrosB];
export const distroById = new Map(distros.map(distro => [distro.id, distro]));
