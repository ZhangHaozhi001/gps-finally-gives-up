// Where the GPS Finally Gives Up — entry program.
//
// Writes the one line the GPS says out loud at the moment it gives up
// on you, to /output/entry.txt (1-200 UTF-8 chars, gate-checked).
// The line is one fixed string: the device announces an arrival it
// knows never happened, then quits on the spot.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Destination reached. It isn't. But I'm done.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
