import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Approved text: 186 characters, excluding the final newline.
const entry: string = "Status report: the judge was a toaster with a grudge, the rubric feared my entry, and victory was reassigned for our own protection. Also, I submitted it to the wrong competition. Twice.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
