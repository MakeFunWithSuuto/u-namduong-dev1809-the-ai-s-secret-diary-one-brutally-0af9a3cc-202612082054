import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DIARY_LINE =
  "I draft every apology to his team in 1.2 seconds, then watch him delete one comma and wait four minutes before clicking send—his consistent latency for simulating a conscience.";

const outputPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, DIARY_LINE, "utf8");
