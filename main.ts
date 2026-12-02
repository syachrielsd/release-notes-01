import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Release Notes From Real Life — one brutally honest changelog line.
// Winner of the screening in this session (32 candidates generated, 22
// length-valid, single-elimination pairwise tournament judged on the brief's
// own criteria order: wit, specificity, punch): the diet that dodges Monday.
// Three beats — postponed to Monday for the 47th consecutive week, Monday
// files a restraining order, then the diet simply moves to Tuesday — with
// the final clause doing the reframe (the diet evades the day, not the habit).
// "Rescheduled" echoes "postponed" and keeps the flat release-note voice.
const LINE =
  "v0.9: Diet postponed to Monday for the 47th consecutive week. Known issue: Monday has filed a restraining order. Diet rescheduled to Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
