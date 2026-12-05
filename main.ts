// indonesia-one-line - make.fun entry for u-rainaaprilia-indonesia-in-one-line-13ce195d.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-280
// characters of UTF-8 and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one concrete taste of Indonesia, then the ticket.
// Judge brief, in priority order: (1) plainly promotes Indonesia
// through its food/people/culture, (2) one concrete thing to taste
// rather than adjectives, (3) makes the reader want to book now,
// (4) every word carries weight, (5) fresh, like someone who was there.
// Revision 2: the closer "tastes even better than the photos" assumed
// photos the reader never saw. "Come hungry" speaks directly to the
// reader and turns the ticket into an appetite, and "better than it
// looks" compares taste to the very scene just painted — the line now
// ends on the reader's own hunger, which is what books the flight.
const ENTRY = "A street vendor in Ubud slides you nasi goreng still sizzling from the wok, mist lifting off the rice terraces behind him \u2014 book the flight and come hungry; Indonesia tastes even better than it looks.";

// Guard the gate: the entry must stay inside its character cap and stay
// a single line, since the judge reads exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim() || ENTRY.includes('\n')) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 280`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
if (readFileSync(target, 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
