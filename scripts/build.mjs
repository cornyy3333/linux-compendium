import { spawnSync } from 'node:child_process';

const commands = [
  ['node_modules/vite/bin/vite.js', 'build', ...process.argv.slice(2)],
  ['--import', './scripts/ts-loader.mjs', 'scripts/routes.mjs'],
];

for (const args of commands) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
