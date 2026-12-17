import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  '2030 prediction: my fridge will have a subscription, my toaster will need two-factor authentication, and I will still be saying "sorry, you were on mute."';

const OUTPUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), TEXT + "\n", "utf8");
