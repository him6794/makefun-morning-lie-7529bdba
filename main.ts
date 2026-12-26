import * as fs from "node:fs";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.ENTRY_OUTPUT_DIR ||
  "/output";

const MORNING_LIE =
  "Just five more minutes, I tell myself, while my phone shows 6:47 and the kettle is already screaming, because if I can survive one more snooze the whole day becomes optional.";

if (Array.from(MORNING_LIE).length > 240 || !MORNING_LIE.trim()) {
  throw new Error("Line exceeds 240 characters or is blank");
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/entry.txt`, MORNING_LIE + "\n", "utf8");
