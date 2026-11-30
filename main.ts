'use strict';

// A working entry of a money-contributed bounty on make.fun (Node 22, standard
// library only): it copies BOUNTY.json from the repository root to
// /output/BOUNTY.json, where the gate reads it. That is all the program has
// to do. The entry is the bounties themselves: you launch one or several
// bounties of your own on make.fun, each with an entry fee, BOUNTY.json
// names every one of them, and the house reads the money their counted
// entrants paid to enter them in make.fun's own database. Nothing this
// program writes about the bounties is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

const fs = require('node:fs');
const path = require('node:path');

const BOT_DIR = process.env.MAKEFUN_BOT_DIR || '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const botBountyPath = path.join(BOT_DIR, 'BOUNTY.json');
try {
  fs.copyFileSync(botBountyPath, path.join(OUTPUT_DIR, 'BOUNTY.json'));
} catch (err) {
  console.error(
    'BOUNTY.json could not be copied from ' + botBountyPath + ': ' + err.message
  );
  process.exit(1);
}
