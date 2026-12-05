// make.fun "One Line to Your Past Self Before That Trade" entry.
// The program writes exactly one line (1-280 UTF-8 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me: that 20x LUNA long at 2am - it's not 'finally recovering', it's your liquidation lagging on the feed; close it, keep the 900, go to bed.";

const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim() === "") {
  throw new Error(`invalid entry line: ${chars} characters`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, "utf8");
