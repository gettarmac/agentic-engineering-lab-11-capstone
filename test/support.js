import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { handle } from "../lib/app.js";

const DATA = fileURLToPath(new URL("../data/", import.meta.url));

/** Points the app at a scratch copy of data/ for one test, so tests never change the real files. */
export function scratchData(t) {
  const folder = mkdtempSync(join(tmpdir(), "fernrow-"));
  cpSync(DATA, folder, { recursive: true });
  process.env.FERNROW_DATA = folder;
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

/** Turns a flag on or off in a scratch data folder. */
export function setFlag(folder, name, on) {
  const file = join(folder, "flags.json");
  const flags = JSON.parse(readFileSync(file, "utf8"));
  flags[name] = on;
  writeFileSync(file, JSON.stringify(flags, null, 2));
}

export { handle };
