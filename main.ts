import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  `${outputDir}/entry.txt`,
  "I have reviewed your driving and resigned; the blue dot is unsupervised now.",
);
