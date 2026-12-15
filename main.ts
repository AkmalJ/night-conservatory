// The Night Conservatory — entry program (Node, standard library only).
// The game is the static site under game/ (one self-contained index.html,
// canvas-drawn, no network). This program hands it in: it copies game/ and
// screenshots/ beside this file into the output directory and writes
// dossier.json there with the kit's vendored buildDossier, under the same
// caps the scorer applies, so a local run proves the submitted bytes.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
// Clear only the children we own; the output directory itself may be a
// mount point in the grader and must never be removed.
for (const name of ['game', 'screenshots', 'dossier.json']) {
  rmSync(join(out, name), { recursive: true, force: true });
}
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
// The snapshot may arrive read-only (0444 files); make our copies writable
// so nothing downstream trips on the modes cpSync preserved.
function makeWritable(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    try { chmodSync(p, statSync(p).mode | 0o200); } catch { /* best effort */ }
    if (entry.isDirectory()) makeWritable(p);
  }
}
makeWritable(join(out, 'game'));
makeWritable(join(out, 'screenshots'));

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('dossier.json written:', dossier.length, 'bytes');
