// Brass & Botany — Spot the Difference
//
// A clockwork-greenhouse spot-the-difference game: six richly painted canvas
// scenes (dawn greenhouse, inventor's workshop, clock tower garden, rainy
// conservatory, star observatory terrace, winter glasshouse), each hiding
// seven differences between the original panel and the changed one. Players
// click either panel, chain fast finds for combo bonuses, spend from a pool
// of three hints, and race a two-minute clock per scene.
//
// This program is the entry's packager. It copies the playable game/ folder
// and the screenshots/ folder that sit beside this file into the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), then writes dossier.json
// with the official buildDossier helper from the vendored starter kit, using
// exactly the caps the competition publishes. Node standard library only:
// nothing needs installing before it runs.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log('Brass & Botany packaged into ' + outDir + ' (game/, screenshots/, dossier.json)');
