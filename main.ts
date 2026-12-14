import * as fs from "node:fs";
import * as path from "node:path";

type TinyHoliday = Readonly<{ title: string; ritual: string }>;

const words = (...parts: string[]): string => parts.join(" ");

const invented: TinyHoliday = {
  title: words("Password", "Amnesty", "Day"),
  ritual: words(
    "forgive the password you keep resetting,",
    "then replace it with a tiny compliment",
    "you'll enjoy typing every time",
  ),
};

function render(holiday: TinyHoliday): string {
  return `${holiday.title}: ${holiday.ritual}.`;
}

function assertWithinGate(text: string): void {
  const size = [...text].length;
  if (size < 1 || size > 140) throw new RangeError(`gate 1-140, saw ${size}`);
  if (!text.trim()) throw new RangeError("gate rejects blank text");
}

const result: string = render(invented);
assertWithinGate(result);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), result, "utf8");
