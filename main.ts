// Best One Line of Python — one-line entry for make.fun.
// Writes the Python one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "print('\\n'.join('Fizz'*(i%3==0)+'Buzz'*(i%5==0) or str(i) for i in range(1,101)))";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
