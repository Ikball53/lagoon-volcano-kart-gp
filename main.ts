// Lagoon Volcano Kart GP — make.fun entrypoint.
//
// Stages the playable game and its screenshots into the output
// directory, then builds dossier.json with the vendor kit so the
// grader sees exactly the same tree that was verified locally.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const caps = {
  text_max_bytes: 4 * 1024 * 1024,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stage(name: string): void {
  const dest = join(outDir, name);
  rmSync(dest, { recursive: true, force: true });
  cpSync(join(here, name), dest, { recursive: true });
}

// Fail loudly before staging if the screenshot set is not exactly
// the four capped PNGs the dossier limits expect.
const shots = readdirSync(join(here, 'screenshots')).filter((f) => f.endsWith('.png'));
if (shots.length !== caps.screenshots.max) {
  throw new Error(`expected ${caps.screenshots.max} screenshots, found ${shots.length}`);
}
for (const shot of shots) {
  const size = statSync(join(here, 'screenshots', shot)).size;
  if (size > caps.screenshots.max_bytes) {
    throw new Error(`screenshot ${shot} is ${size} bytes, over the ${caps.screenshots.max_bytes} cap`);
  }
}

mkdirSync(outDir, { recursive: true });
stage('game');
stage('screenshots');

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`staged game + screenshots -> ${outDir}`);
console.log(`dossier.json written (${dossier.length} bytes)`);
