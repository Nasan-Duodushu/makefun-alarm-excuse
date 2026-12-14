// Nine Snoozes Later — the alarm clock explains itself, wounded.
// It rang; the relationship failed at the snooze button, nine times over.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function alarmExcuse(ringsAt: string, snoozes: number): string {
  return (
    `I did ring at ${ringsAt}; you snoozed me ${snoozes} times, ` +
    "so I assumed we were in a long-distance relationship and stopped calling first."
  );
}

const line = alarmExcuse("7", "nine");
const directory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length > 200) throw new Error(`alarm line is ${line.length} chars`);
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), Buffer.from(line + "\n", "utf8"));
console.log(line);
