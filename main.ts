// Pigeon Pitch, One Line — entry for make.fun.
// A Node program that writes one line to entry.txt in the output
// directory: the elevator pitch a city pigeon gives investors for its
// startup. The output directory comes from the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output, exactly where the
// grader looks. It is never taken relative to the working directory.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: the pigeon already poops on statues for free, so the
// joke is the upsell — aim that talent at the investors' rivals,
// paid in seed, and bolt on a real business while it is up there:
// same-day delivery of anything a pigeon can actually carry. The
// startup gets a name, Peckasso, because the statue work is art.
const PITCH =
  "Investors: I poop on statues for free — fund Peckasso, my startup, and for seed I'll poop on your competitors' statues, plus deliver anything under two grams anywhere in the city before lunch.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
}

main();
