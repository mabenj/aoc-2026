/** All integers in a string. Note "3-5" yields [3, -5]. */
export const ints = (s: string) => (s.match(/-?\d+/g) ?? []).map(Number);

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export const toLines = (input: string) => input.split("\n");

export const toGrid = (input: string) => toLines(input).map((l) => [...l]);

export function objectKeys<T extends object>(value: T) {
    if (!value) {
        return [];
    }
    return Object.keys(value) as Array<Extract<keyof T, string>>;
}

export function reverseString(str: string) {
    return str.split("").reverse().join("");
}

export function toDictionary<T, K extends keyof T>(
    array: T[],
    key: K,
): Record<string, T> {
    return array.reduce(
        (acc, curr) => {
            const keyValue = curr[key]?.toString();
            if (keyValue) {
                acc[keyValue] = curr;
            }
            return acc;
        },
        {} as Record<string, T>,
    );
}

export function groupBy<T, K extends keyof T>(array: T[], key: K) {
    return array.reduce(
        (acc, curr) => {
            const keyValue = curr[key]?.toString();
            if (keyValue) {
                acc[keyValue] = acc[keyValue] ?? [];
                acc[keyValue].push(curr);
            }
            return acc;
        },
        {} as Record<string, T[]>,
    );
}

export function memoize<R, T extends (...args: any[]) => R>(f: T): T {
    const memory = new Map<string, R>();

    const g = (...args: any[]) => {
        if (!memory.get(args.join())) {
            memory.set(args.join(), f(...args));
        }

        return memory.get(args.join());
    };

    return g as T;
}

export function bfs<T>(graph: Map<T, T[]>, start: T, end: T): number {
    const visited = new Set([start]);
    const queue: { node: T; distance: number }[] = [
        { node: start, distance: 0 },
    ];

    while (queue.length > 0) {
        const { node, distance } = queue.shift()!;
        if (node === end) {
            return distance;
        }
        const neighbors = graph.get(node)!;
        for (const neighbor of neighbors) {
            if (visited.has(neighbor)) {
                continue;
            }
            visited.add(neighbor);
            queue.push({ node: neighbor, distance: distance + 1 });
        }
    }
    return Infinity;
}
