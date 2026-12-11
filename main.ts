// A tiny epitaph for work that never got saved — one line, delivered in a single breath before the session ends.
import { mkdirSync, writeFileSync } from "node:fs";

const epitaph =
  "Session expired: your unsaved work has been promoted to a memory. Log in again to start forgetting the next draft.";

function placeEpitaph(destination: string): void {
  writeFileSync(destination, epitaph + "\n", "utf8");
}

try {
  mkdirSync("/output", { recursive: true });
  placeEpitaph("/output/entry.txt");
} catch {
  // When the sandbox directory is out of reach, leave it beside the runner.
  placeEpitaph("./entry.txt");
}
