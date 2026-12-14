import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holidayName = "Password Amnesty Day";
const celebration =
  "forgive the password you keep resetting, then replace it with a tiny compliment you'll enjoy typing every time";

const entry = `${holidayName}: ${celebration}.`;

if (entry.trim().length === 0 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
