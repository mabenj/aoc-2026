import { join } from "node:path";
import { DAYS, YEAR, puzzleUrl } from "./aoc.ts";
import type { Answers } from "./answers.ts";
import { ROOT, prettyMs } from "./solve.ts";

const FILE = join(ROOT, "README.md");
const START = "<!-- stars:start -->";
const END = "<!-- stars:end -->";

export async function updateReadme(answers: Answers) {
    const cell = (day: number, part: "1" | "2") => {
        const rec = answers[day]?.[part];
        return rec?.answer ? `⭐ (${prettyMs(rec.ms ?? 0)})` : "";
    };
    const rows = Array.from({ length: DAYS }, (_, i) => {
        const day = i + 1;
        const dir = `days/${String(day).padStart(2, "0")}/solution.ts`;
        const name = answers[day] ? `[Day ${day}](${dir})` : `Day ${day}`;
        return `| ${name} | ${cell(day, "1")} | ${cell(day, "2")} | [puzzle](${puzzleUrl(day)}) |`;
    });
    const table = [
        `| ${YEAR} | Part 1 | Part 2 | |`,
        "| :--- | :--- | :--- | :--- |",
        ...rows,
    ].join("\n");

    const readme = await Bun.file(FILE).text();
    const [before, rest] = readme.split(START);
    const after = rest?.split(END)[1];
    if (after === undefined) {
        throw new Error(`README.md is missing the ${START} ${END} markers`);
    }
    await Bun.write(FILE, `${before}${START}\n${table}\n${END}${after}`);
}
