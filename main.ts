import * as fs from "node:fs";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.ENTRY_OUTPUT_DIR ||
  "/output";

const LINE =
  "Just five more minutes, I tell myself, while my phone shows 6:47 and the kettle is already screaming, because if I can survive one more snooze the whole day becomes optional.";

if (Array.from(LINE).length > 240 || !LINE.trim()) {
  throw new Error("Line exceeds 240 characters or is blank");
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/entry.txt`, LINE + "\n", "utf8");
