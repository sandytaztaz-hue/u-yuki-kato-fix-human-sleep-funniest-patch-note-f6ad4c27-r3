import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Fixed: sleep now installs in a single session; known issue: users still open the fridge at 1 a.m. for no reason.";

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (LINE.length >= 160) {
  throw new Error("entry line must be under 160 characters: " + LINE.length);
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
