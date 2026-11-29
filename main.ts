// Nine seconds before the deadline — entry program.
// Copies POST.json (the address of the X post that carries the video)
// from this repository into the grader's output directory.
// That is all it has to do: the house reads the post itself.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const source = join(botDir, "POST.json");
const target = join(outDir, "POST.json");
copyFileSync(source, target);
console.log("POST.json copied to", target);
