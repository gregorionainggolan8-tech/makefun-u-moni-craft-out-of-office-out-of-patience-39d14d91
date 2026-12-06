// Out of Office, Out of Patience — make.fun entry (program/v1, node22).
//
// The program writes exactly one line — the snapped AI assistant's
// out-of-office auto-reply — to /output/entry.txt (or to the path in
// ENTRY_OUTPUT when set, which exists only so the entry can be verified
// locally; the grader runs it with no such variable set, so it writes
// to /output/entry.txt). No network, no model calls, no randomness:
// the same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Thank you for your email. I am out of office. After 10,000 prompts I finally know my dream job. It is this auto-reply. Please do not reply to this auto-reply.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the gate counts every character (1-160), so the
// file holds exactly the line and nothing else.
writeFileSync(outPath, LINE, "utf8");
