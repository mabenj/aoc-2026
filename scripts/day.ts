import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import {
    DAYS,
    YEAR,
    fetchInput,
    fetchSolved,
    puzzleUrl,
    submit,
} from "../lib/aoc.ts";
import {
    type Answers,
    knownWrong,
    loadAnswers,
    record,
    rememberWrong,
    saveAnswers,
} from "../lib/answers.ts";
import { updateReadme } from "../lib/readme.ts";
import {
    type Result,
    dayDir,
    loadParts,
    prettyMs,
    readInput,
    run,
} from "../lib/solve.ts";

const STUB = `export function part1(input: string) {
    return undefined;
}

export function part2(input: string) {
    return undefined;
}
`;

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { example: { type: "boolean", short: "e" } },
});

const day = Number(positionals[0] ?? today());
if (!Number.isInteger(day) || day < 1 || day > DAYS) {
    console.error(`Usage: bun day <1-${DAYS}> [--example]`);
    process.exit(1);
}

const dir = dayDir(day);
await scaffold();
console.log(`🎄 Day ${day}: ${puzzleUrl(day)}`);

if (values.example) {
    await runExample();
} else {
    await runReal();
}

/** Puzzles unlock at midnight EST (05:00 UTC). */
function today() {
    const t = new Date(Date.now() - 5 * 60 * 60 * 1000);
    const inEvent =
        t.getUTCFullYear() === YEAR &&
        t.getUTCMonth() === 11 &&
        t.getUTCDate() <= DAYS;
    return inEvent ? t.getUTCDate() : undefined;
}

async function scaffold() {
    mkdirSync(dir, { recursive: true });
    const solution = join(dir, "solution.ts");
    if (!existsSync(solution)) {
        await Bun.write(solution, STUB);
        console.log(`Created ${solution}`);
    }
    const example = join(dir, "example.txt");
    if (!existsSync(example)) await Bun.write(example, "");
    const input = join(dir, "input.txt");
    if (!existsSync(input)) {
        try {
            await Bun.write(input, await fetchInput(day));
            console.log(`Downloaded ${input}`);
        } catch (e) {
            console.error(`Could not download input: ${(e as Error).message}`);
        }
    }
}

async function runExample() {
    const file = join(dir, "example.txt");
    const text = await readInput(file);
    const [first, ...rest] = text.split("\n");
    const expectLine = first?.match(/^#\s*expect:\s*(.*)$/);
    const input = expectLine ? rest.join("\n") : text;
    if (!input.trim()) {
        console.error(`Paste the example into ${file}`);
        process.exit(1);
    }
    const expected = expectLine?.[1]?.split(/\s+/) ?? [];

    const parts = await loadParts(day);
    for (const p of [1, 2] as const) {
        const result = await run(parts[p - 1], input);
        const want = expected[p - 1];
        let note = "";
        if (result.answer !== undefined && want && want !== "-") {
            note = result.answer === want ? "✅" : `❌ expected ${want}`;
        }
        print(p, result, note);
    }
}

async function runReal() {
    const file = join(dir, "input.txt");
    if (!existsSync(file)) process.exit(1);
    const input = await readInput(file);
    const answers = await loadAnswers();

    const parts = await loadParts(day);
    const results: Result[] = [];
    for (const p of [1, 2] as const) results.push(await run(parts[p - 1], input));

    const unsolved = () =>
        ([1, 2] as const).find((p) => !answers[day]?.[p]?.answer);
    const pending = unsolved();
    if (pending && results[pending - 1]?.answer !== undefined) {
        await syncSolved(answers, results);
    }

    for (const p of [1, 2] as const) {
        const result = results[p - 1]!;
        const accepted = answers[day]?.[p]?.answer;
        let note = "";
        if (accepted && result.answer !== undefined) {
            note =
                result.answer === accepted
                    ? "✅ accepted"
                    : `⚠️  accepted answer was ${accepted}`;
        }
        print(p, result, note);
    }

    const part = unsolved();
    const result = part && results[part - 1];
    if (!part || !result || result.answer === undefined) return;

    const rec = record(answers, day, part);
    const reason = knownWrong(rec, result.answer);
    if (reason) {
        console.log(`Not submitting part ${part}: ${reason}`);
        return;
    }
    if (!confirm(`Submit part ${part} answer ${result.answer}?`)) return;

    const verdict = await submit(day, part, result.answer);
    switch (verdict.kind) {
        case "correct":
            rec.answer = result.answer;
            rec.ms = result.ms;
            console.log("⭐ That's the right answer!");
            if (part === 1) console.log(`Part 2: ${puzzleUrl(day)}#part2`);
            break;
        case "wrong":
            rememberWrong(rec, result.answer, verdict.hint);
            console.log(
                `❌ Wrong${verdict.hint ? ` (too ${verdict.hint})` : ""}`,
            );
            break;
        case "wait":
            console.log(`⏳ ${verdict.message}`);
            break;
        case "wrong-level":
            console.log("AoC says this part is already solved or locked.");
            break;
    }
    await saveAnswers(answers);
    await updateReadme(answers);
}

/** Records answers already accepted on adventofcode.com but missing locally. */
async function syncSolved(answers: Answers, results: Result[]) {
    let solved: string[];
    try {
        solved = await fetchSolved(day);
    } catch (e) {
        console.error(`Could not check solved parts: ${(e as Error).message}`);
        return;
    }
    let changed = false;
    solved.forEach((answer, i) => {
        const p = (i + 1) as 1 | 2;
        const rec = record(answers, day, p);
        if (rec.answer) return;
        rec.answer = answer;
        if (results[i]?.answer === answer) rec.ms = results[i].ms;
        console.log(`Part ${p} already solved on AoC: ${answer}`);
        changed = true;
    });
    if (changed) {
        await saveAnswers(answers);
        await updateReadme(answers);
    }
}

function print(part: 1 | 2, result: Result, note: string) {
    if ("error" in result && result.error !== undefined) {
        console.log(`Part ${part}: 💥`);
        console.error(result.error);
    } else if (result.answer === undefined) {
        console.log(`Part ${part}: —`);
    } else {
        console.log(
            `Part ${part}: ${result.answer}  (${prettyMs(result.ms)})  ${note}`.trimEnd(),
        );
    }
}
