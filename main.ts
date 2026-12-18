// Stack Hammer hand-in: stage game/ + screenshots/ into the output dir and
// write the dossier the bounty scorer recomputes from those same files.
import { cpSync, mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function stageTree(name: string): number {
  const from = join(here, name);
  const to = join(outDir, name);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  return readdirSync(to).length;
}

mkdirSync(outDir, { recursive: true });
const gameEntries = stageTree('game');
const shotEntries = stageTree('screenshots');
const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`stack-hammer: staged game (${gameEntries}) + screenshots (${shotEntries}), dossier ${dossier.length} bytes -> ${outDir}`);
