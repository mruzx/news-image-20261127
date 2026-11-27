// News-image entry: "The World" front page for Friday 27 November 2026.
// The image is entry.png beside this file (a newspaper front page drawn from the
// day's wire reports: Gulf strikes in Kuwait and Jazan, the EU summit, the
// Thanksgiving storm, Ebola in Congo, China stocks, and snap polls).
// The program copies it to /output/entry.png. Deterministic: same bytes every run.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), dest);
// Fail loudly instead of shipping a truncated file: the gate requires a whole
// PNG of at most 1 MiB and 1024 by 1024 pixels, and both runs must match.
const bytes = statSync(dest).size;
if (bytes === 0 || bytes > 1048576) throw new Error(`entry.png is ${bytes} bytes`);
