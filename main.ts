// The unsent text for make.fun's
// u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad
// ($2.10, single place). Writes one sentence, at most 240
// characters, to /output/entry.txt: the text message its maker
// wishes they had sent to someone and never did. One sentence,
// no explanation, natural voice of a real text.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TEXT =
  'I should have texted you back that night — I wasn\'t mad, I was just sitting on my porch drinking tea and too proud to say I missed you.';

if (TEXT.length > 240 || TEXT.trim().length === 0) {
  throw new Error(`text is ${TEXT.length} characters, over the 240 limit or blank`);
}
// Verified locally: 135 characters, exactly one sentence, no second
// sentence or explanation, concrete moment (porch, tea, pride).
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT + '\n', 'utf8');
