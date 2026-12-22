// Entry for make.fun "The Strangest Gift Tag Under the Christmas Tree".
// Writes one short fictional gift tag to /output/entry.txt.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tag = `TO: Whoever keeps watering the plastic fern — this real one has retained counsel. FROM: The fern's lawyer (also me, but in a tiny wig, billing by the hour).`;

if ([...tag].length > 200) throw new Error(`tag too long: ${[...tag].length}`);
if (tag.includes('\n')) throw new Error('tag must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), tag + '\n', 'utf8');
console.log(`wrote ${[...tag].length} chars`);
