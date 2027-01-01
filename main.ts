// House Rules Curling — entry builder (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file to the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes dossier.json
// with buildDossier from the vendored make.fun library, unchanged from the kit.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const f of ["game/index.html", "screenshots", "LICENSE", "README.md"]) {
  if (!existsSync(join(here, f))) throw new Error(`missing deliverable: ${f}`);
}
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

// The scorer's caps, as the kit starter passes them.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("House Rules Curling: game/, screenshots/ and dossier.json written to", out);
