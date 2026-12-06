import { toLines, objectKeys } from "../../lib/utils";

export function part1(input: string) {
    const [first, second, third] = getIdsSorted(toLines(input).map(Number));
    return first * second * third;
}

export function part2(input: string) {
    const [thirdLast, secondLast, last] = getIdsSorted(
        toLines(input).map(Number),
    ).slice(-3);
    return thirdLast * secondLast * last;
}

function getIdsSorted(ids: number[]) {
    const counts = {} as Record<number, number>;
    for (const id of ids) {
        counts[id] ??= 0;
        counts[id]++;
    }
    return objectKeys(counts).sort((a, b) => counts[b] - counts[a]);
}
