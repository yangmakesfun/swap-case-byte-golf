import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputFile = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputFile) throw new Error("No .in file found in input directory");

const data = readFileSync(join(inputDir, inputFile));

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    data[i] = byte ^ 32;
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputFile.replace(/\.in$/, ".out")), data);
