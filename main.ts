// Twin Postcards — Spot the Difference. Entry program for make.fun (Node, standard library only).
// The game itself is the static page in game/ (one self-contained index.html, no network, no
// libraries). This program hands it in: it copies game/ and screenshots/ from beside this file
// into the output directory and writes dossier.json there with the vendored make.fun library,
// which is the summary the judge reads.
//
// Local run:  MAKEFUN_OUTPUT_DIR=/tmp/std-out node main.ts
// Then open game/index.html in a browser (or serve this folder) to play.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's own limits: at most 4 screenshots of at most 256 KiB each,
// a bounded game tree, and a bounded dossier text size.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Twin Postcards handed in: game/, screenshots/ and dossier.json written to ' + out);
