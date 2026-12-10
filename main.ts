// Your Session Has Expired: writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Session expired: your unsaved work has been promoted to a memory. Log in again to start forgetting the next draft.';

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', LINE + '\n');
} catch {
  writeFileSync('entry.txt', LINE + '\n');
}
