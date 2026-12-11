// Your Session Has Expired — one-line entry.
// Writes the entry line to /output/entry.txt, falling back to ./entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Session expired: your unsaved work has been promoted to a memory. Log in again to start forgetting the next draft.';

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', LINE + '\n');
} catch {
  // /output unavailable (e.g. local run): write next to the working directory.
  writeFileSync('entry.txt', LINE + '\n');
}
