import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line: one standalone joke, 1..200 characters.
const LIMIT = 200;
const line = "My password manager remembers 300 passwords so I don't have to, except the one for the password manager, which I have to type twelve times a day.";

const n = [...line].length;
if (n < 1 || n > LIMIT) throw new Error(`length ${n} is outside 1..${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line);
console.log(`wrote entry.txt (${n} characters)`);
