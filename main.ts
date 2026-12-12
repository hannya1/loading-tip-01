// A fixed loading-screen tip about assembling furniture at home.
// The entry satisfies the UTF-8 gate: 1-160 characters and at most 25 words.
// Output contains one sentence, with no whitespace padding or trailing newline.

import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const TIP = "When assembling flat-pack furniture, save the extra screw so you can show the paramedics what you think happened.";

if (!TIP.trim()) {
  throw new Error('Tip must contain non-whitespace text.');
}
if (TIP !== TIP.trim()) {
  throw new Error('Tip must not start or end with whitespace.');
}
if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u.test(TIP)) {
  throw new Error('Tip must not contain control characters or line breaks.');
}
if (!/^[^.!?]+[.!?]$/u.test(TIP)) {
  throw new Error('Tip must have exactly one sentence-ending punctuation mark, at the end.');
}
const characterCount = Array.from(TIP).length;
const wordCount = TIP.split(/\s+/u).length;
if (characterCount > 160) {
  throw new Error(`Tip has ${characterCount} characters; maximum is 160.`);
}
if (wordCount > 25) {
  throw new Error(`Tip has ${wordCount} words; maximum is 25.`);
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const targetPath = resolve(outputDirectory, 'entry.txt');
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(targetPath, TIP, 'utf8');
console.log(`Characters: ${characterCount}`);
console.log(`Words: ${wordCount}`);
console.log(`Target: ${targetPath}`);
console.log(TIP);
