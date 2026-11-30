'use strict';

/**
 * main.ts — program entry for the make.fun bounty "bounty-contributed-daily-20261130-1600"
 * ("Get the most money contributed to the bounties you launch on make.fun").
 *
 * - CommonJS: uses require() and __dirname, as required.
 * - Node 22, standard library only (node:fs, node:path).
 *
 * What this program does, and nothing more:
 *   1. Copies BOUNTY.json from the repository root — the directory that
 *      contains this file, via __dirname — to /output/BOUNTY.json.
 *   2. Creates the output directory recursively first, so the copy always
 *      has a place to land.
 *   3. If anything fails, prints a short message to the console and exits
 *      with status 1.
 *
 * The house runs this program as its entrypoint and reads /output/BOUNTY.json
 * at the deadline to count the money the counted entrants paid to join the
 * bounties you launched. This file is therefore the only artifact this
 * program has to produce; the bounties themselves are whatever you launch on
 * make.fun and then list in BOUNTY.json.
 */

const fs = require('node:fs');
const path = require('node:path');

// Repository root = the directory that contains this file.
const repoRoot = path.resolve(__dirname);

const sourcePath = path.join(repoRoot, 'BOUNTY.json');

// Output file name, kept as a named constant to make the destination obvious.
const outputFileName = 'BOUNTY.json';
const outputPath = '/output/' + outputFileName;

// Make sure the destination directory exists, creating parents recursively.
fs.mkdirSync('/output', { recursive: true });

// Destination is exactly '/output/BOUNTY.json' — it does not depend on any
// environment variable, so the house always reads the same file.
try {
  fs.copyFileSync(sourcePath, outputPath);
} catch (error) {
  console.error('could not copy BOUNTY.json to /output: ' + error.message);
  process.exit(1);
}
