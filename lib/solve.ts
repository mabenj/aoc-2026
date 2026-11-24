import { join } from "node:path";

export type Answer = number | string | bigint | undefined;
type Part = (input: string) => Answer | Promise<Answer>;

export const ROOT = join(import.meta.dir, "..");

export const dayDir = (day: number) =>
    join(ROOT, "days", String(day).padStart(2, "0"));

export async function readInput(path: string) {
    const text = await Bun.file(path).text();
    return text.replaceAll("\r\n", "\n").replace(/\n+$/, "");
}

export async function loadParts(day: number): Promise<[Part?, Part?]> {
    const mod = await import(join(dayDir(day), "solution.ts"));
    return [mod.part1, mod.part2];
}

export type Result =
    | { answer: string; ms: number }
    | { answer: undefined; error?: unknown };

export async function run(part: Part | undefined, input: string): Promise<Result> {
    if (!part) return { answer: undefined };
    try {
        const start = performance.now();
        const answer = await part(input);
        const ms = performance.now() - start;
        return answer === undefined
            ? { answer: undefined }
            : { answer: String(answer), ms };
    } catch (error) {
        return { answer: undefined, error };
    }
}

export function prettyMs(ms: number) {
    if (ms < 1) return `${ms.toFixed(2)}ms`;
    if (ms < 1000) return `${Math.round(ms)}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
}
