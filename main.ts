import { mkdirSync, writeFileSync } from "node:fs";

// Minute-by-minute forecasts, porch-by-porch luck.
const prediction =
  "By 2030, weather apps will forecast rain for your street at 4:12 and sun at 4:19; your neighbor's porch will get both, and yours will get the apology.";

if (prediction.length < 1 || prediction.length > 160) {
  throw new Error(`prediction must be 1-160 characters, got ${prediction.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", prediction + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", prediction + "\n", "utf8");
}

console.log(prediction);
