// The One-Sentence Office Joke-Off — make.fun entry
// The joke: the office wellness program hands everyone standing desks, and
// the perk turns out to be a better view of the deadlines rolling in. One
// sentence, under the bounty's 200-character limit, written for the judge's
// order of merit: humor first, then originality, then clarity.
// Prints the joke and saves it to output/entry.txt in the current working
// directory. No external dependencies: only Node.js built-ins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Our office wellness program gave everyone standing desks, so now we can all watch our deadlines roll toward us from a much better vantage point.";

function main(): void {
  console.log(line);

  const outputDir: string = join(process.cwd(), "output");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

main();
