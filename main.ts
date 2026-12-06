import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "WARNING: The previous owner spoke to this device in a baby voice every night, so it diagnosed him as needing a parent and has filed the recordings in your warranty file.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
