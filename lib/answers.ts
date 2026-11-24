import { join } from "node:path";
import { ROOT } from "./solve.ts";

export type PartRecord = {
    answer?: string;
    ms?: number;
    wrong?: string[];
    tooLow?: string;
    tooHigh?: string;
};
export type Answers = Record<string, Partial<Record<"1" | "2", PartRecord>>>;

const FILE = join(ROOT, "answers.json");

export const loadAnswers = async (): Promise<Answers> =>
    Bun.file(FILE).json();

export const saveAnswers = (answers: Answers) =>
    Bun.write(FILE, JSON.stringify(answers, null, 4) + "\n");

export function record(answers: Answers, day: number, part: 1 | 2) {
    const d = (answers[day] ??= {});
    return (d[`${part}`] ??= {});
}

const isInt = (s: string) => /^-?\d+$/.test(s);

/** Why AoC would certainly reject this answer, based on earlier replies. */
export function knownWrong(rec: PartRecord, answer: string): string | null {
    if (rec.wrong?.includes(answer)) return "already rejected";
    if (!isInt(answer)) return null;
    if (rec.tooLow && BigInt(answer) <= BigInt(rec.tooLow)) {
        return `${rec.tooLow} was already too low`;
    }
    if (rec.tooHigh && BigInt(answer) >= BigInt(rec.tooHigh)) {
        return `${rec.tooHigh} was already too high`;
    }
    return null;
}

export function rememberWrong(
    rec: PartRecord,
    answer: string,
    hint?: "low" | "high",
) {
    (rec.wrong ??= []).push(answer);
    if (!isInt(answer)) return;
    const n = BigInt(answer);
    if (hint === "low" && (!rec.tooLow || n > BigInt(rec.tooLow))) {
        rec.tooLow = answer;
    }
    if (hint === "high" && (!rec.tooHigh || n < BigInt(rec.tooHigh))) {
        rec.tooHigh = answer;
    }
}
