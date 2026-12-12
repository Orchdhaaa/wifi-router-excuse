import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I didn't drop you, I fainted: 47 devices on my back, my red light blinking SOS, and next door's microwave screaming straight through my 2.4 GHz soul.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error("entry must be one line of 1-200 characters");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
