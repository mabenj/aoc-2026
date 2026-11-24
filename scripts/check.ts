import { existsSync } from "node:fs";
import { join } from "node:path";
import { loadAnswers } from "../lib/answers.ts";
import { dayDir, loadParts, prettyMs, readInput, run } from "../lib/solve.ts";

const answers = await loadAnswers();
let failed = 0;

for (const key of Object.keys(answers).sort((a, b) => +a - +b)) {
    const day = Number(key);
    const file = join(dayDir(day), "input.txt");
    if (!existsSync(file)) {
        console.log(`Day ${day}: skipped (no input.txt)`);
        continue;
    }
    const input = await readInput(file);
    const parts = await loadParts(day);
    for (const p of [1, 2] as const) {
        const expected = answers[key]?.[p]?.answer;
        if (!expected) continue;
        const result = await run(parts[p - 1], input);
        if (result.answer === expected) {
            console.log(`Day ${day} part ${p}: ✅ (${prettyMs(result.ms)})`);
        } else {
            failed++;
            const got =
                "error" in result && result.error
                    ? String(result.error)
                    : result.answer;
            console.log(
                `Day ${day} part ${p}: ❌ got ${got}, expected ${expected}`,
            );
        }
    }
}

process.exit(failed ? 1 : 0);
