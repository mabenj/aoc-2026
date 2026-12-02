export const YEAR = 2026;
export const DAYS = 12;

const USER_AGENT = "github.com/mabenj/aoc-2026 by aoc@markojarvinen.com";

export const puzzleUrl = (day: number) =>
    `https://adventofcode.com/${YEAR}/day/${day}`;

export type Verdict =
    | { kind: "correct" }
    | { kind: "wrong"; hint?: "low" | "high" }
    | { kind: "wait"; message: string }
    | { kind: "wrong-level" };

async function request(day: number, path: string, init: RequestInit = {}) {
    const session = process.env.AOC_SESSION?.trim()
        .replace(/^["']|["']$/g, "")
        .replace(/^session=/, "");
    if (!session) {
        throw new Error("AOC_SESSION is not set (copy .env.example to .env)");
    }
    const res = await fetch(puzzleUrl(day) + path, {
        ...init,
        headers: {
            ...init.headers,
            cookie: `session=${session}`,
            "user-agent": USER_AGENT,
        },
    });
    if (!res.ok) {
        throw new Error(`${res.status} ${res.statusText} from ${res.url}`);
    }
    return res.text();
}

export const fetchInput = (day: number) => request(day, "/input");

/** Answers AoC has already accepted for this day, in part order. */
export async function fetchSolved(day: number): Promise<string[]> {
    const html = await request(day, "");
    return [...html.matchAll(/Your puzzle answer was <code>([^<]*)<\/code>/g)]
        .map((m) => m[1]!);
}

export async function submit(
    day: number,
    part: 1 | 2,
    answer: string,
): Promise<Verdict> {
    const html = await request(day, "/answer", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ level: String(part), answer }),
    });
    return parseVerdict(html);
}

export function parseVerdict(html: string): Verdict {
    const article = html.match(/<article>([\s\S]*?)<\/article>/)?.[1] ?? html;
    const text = article
        .replace(/<[^>]+>/g, "")
        .replace(/\s+/g, " ")
        .trim();

    if (text.includes("That's the right answer")) return { kind: "correct" };
    if (text.includes("That's not the right answer")) {
        if (text.includes("too low")) return { kind: "wrong", hint: "low" };
        if (text.includes("too high")) return { kind: "wrong", hint: "high" };
        return { kind: "wrong" };
    }
    if (text.includes("You gave an answer too recently")) {
        return { kind: "wait", message: text };
    }
    if (text.includes("You don't seem to be solving the right level")) {
        return { kind: "wrong-level" };
    }
    throw new Error(`Unexpected response from AoC: ${text.slice(0, 300)}`);
}
