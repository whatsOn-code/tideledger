// TIDELEDGER hand-in program.
//
// Running `node main.ts` (Node 22.18 or newer, no install step) stages the
// playable game and its screenshots into an output folder, then asks the
// vendored make.fun library to describe that staging area as dossier.json.
// The scorer reruns this file and expects the dossier it produces to match
// the library's own reading of the same game/ and screenshots/ trees, so
// this program does no describing of its own: copy faithfully, then delegate.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
} from './vendor/makefun-game.ts';

// Every path this program touches is anchored to the folder main.ts itself
// lives in, never to the process working directory: the grader reruns this
// file from `/`, so a relative 'game' would point at /game and die.
const programDir = dirname(fileURLToPath(import.meta.url));

// Where the staged entry lands. The grader points MAKEFUN_OUTPUT_DIR at its
// own collection folder (an absolute path, honoured as given); a relative
// value or a plain local run resolves against the program folder, so the
// staging area is the same no matter where the process was started from.
const requestedOutput = process.env.MAKEFUN_OUTPUT_DIR;
const stagingRoot = requestedOutput
  ? isAbsolute(requestedOutput)
    ? requestedOutput
    : resolve(programDir, requestedOutput)
  : join(programDir, 'out');

// The two trees that make up the entry: the static game itself and the
// renders that illustrate it. Both are copied byte for byte.
const payloadTrees = ['game', 'screenshots'] as const;

function stagePayload(): void {
  mkdirSync(stagingRoot, { recursive: true });
  for (const tree of payloadTrees) {
    cpSync(join(programDir, tree), join(stagingRoot, tree), { recursive: true });
  }
}

// The limits this competition's gate enforces, handed to the library so a
// local run refuses exactly what the scorer would refuse: a dossier text of
// at most 160 KiB, no more than four screenshots of 256 KiB apiece, and a
// game tree that stays inside the grader's entry and byte budgets.
const gateLimits = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
};

stagePayload();
const dossierBytes = buildDossier(stagingRoot, gateLimits);
writeFileSync(join(stagingRoot, 'dossier.json'), dossierBytes);
console.log(`tideledger: staged game + screenshots in ${stagingRoot}`);
console.log(`tideledger: dossier.json written (${dossierBytes.length} bytes)`);
