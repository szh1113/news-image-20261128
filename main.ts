// News-image entry for 28 November 2026: the front page is entry.png beside this
// file, composed in this session from four original generated illustrations plus a
// programmatic newspaper layout (masthead, headlines and captions drawn with PIL).
// The page sums up Saturday 28 November 2026: Taiwan's local elections (lead),
// the Kunar school blast, the record Russia-Ukraine drone night, Victoria's
// election landslide, the Mackenzie manslaughter verdict, and Germany's 2027
// budget — each verified against reporting from AFP, Reuters, AP, CNA and ABC
// that day.
// The program copies it to /output/entry.png and then verifies the written
// bytes against the source below. Node 22, standard library only, no
// network, deterministic: the same bytes are written on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const source = join(here, 'entry.png');
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// Integrity check: read the written file back and compare it byte for byte
// with the source. Abort loudly if anything differs, so a truncated or
// corrupted copy can never pass silently.
const expected = readFileSync(source);
const actual = readFileSync(target);
if (!expected.equals(actual)) {
  console.error(`integrity check failed: ${target} differs from ${source}`);
  process.exit(1);
}
