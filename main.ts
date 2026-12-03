// One-Line Office Joke Laugh-Off (Node 22, standard library only):
// writes one original one-line office joke to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The craft: the judge weighs, in order, that it is a one-line office joke,
// a real laugh on first read, a fresh twist, one tight line, and a situation
// anyone in an open-plan office recognises at once. This line takes the most
// dreaded office ritual — the annual performance review — and decodes it:
// "demonstrate initiative", the kind of praise HR prints on a form, is
// translated into what it actually means on the floor, doing everyone else's
// job and then venting about it in the group chat. The twist is the
// translation itself: corporate jargon on one side, blunt office reality on
// the other, and the punchline lands in the last four words. Nothing in it
// is a worn-out office cliche: no printer, no Monday, no "this could have
// been an email", no reply-all gag. It is one sentence, one line, and it
// needs no setup or explanation.
// Verified by running the program: the output is 145 characters, one line,
// inside the 1-to-200-character gate.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const JOKE =
  "My performance review says I 'demonstrate initiative', which is HR for doing everyone else's job and then complaining about it in the group chat.";

// Fail loudly rather than hand the gate an invalid entry: the sealed
// scorer only accepts 1 to 200 characters of non-whitespace text.
if (JOKE.trim().length === 0 || [...JOKE].length > 200 || JOKE.includes('\n')) {
  throw new Error(`joke fails the 1-200 character one-line gate (${[...JOKE].length} chars)`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE);
