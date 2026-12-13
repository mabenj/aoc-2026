import { toLines } from "../../lib/utils";

type Coordinate = { x: number; y: number };
type ReferenceCoordinate = Coordinate & { refId: string };
type BetweenCoordinate = { refId1: string; refId2: string };

type AbsoluteInstruction = Coordinate & { type: "absolute" };
type ReferenceInstruction = ReferenceCoordinate & { type: "reference" };
type BetweenInstruction = BetweenCoordinate & { type: "between" };

type Instruction =
    AbsoluteInstruction | ReferenceInstruction | BetweenInstruction;

export function part1(input: string) {
    const instructions = parseInstructions(toLines(input));
    const { x, y } = resolve(instructions, "SHOVEL");
    return `${x},${y}`;
}

export function part2(input: string) {
    return undefined;
}

function parseInstructions(lines: string[]): Map<string, Instruction> {
    const map = new Map<string, Instruction>();
    for (const line of lines) {
        if (line.includes("is at")) {
            const [id, _is, _at, coords] = line.split(" ");
            const [x, y] = coords.split(",");
            map.set(id, {
                type: "absolute",
                x: Number(x),
                y: Number(y),
            });
        } else if (line.includes("from")) {
            const [id, _is, coords, _from, refId] = line.split(" ");
            const [x, y] = coords.split(",");
            map.set(id, {
                type: "reference",
                x: Number(x),
                y: Number(y),
                refId,
            });
        } else {
            const [id, _is, _between, refId1, _and, refId2] = line.split(" ");
            map.set(id, {
                type: "between",
                refId1,
                refId2,
            });
        }
    }
    return map;
}

function resolve(
    instructions: Map<string, Instruction>,
    instructionId: string,
): Coordinate {
    const instruction = instructions.get(instructionId)!;

    if (instruction.type === "absolute") {
        return { x: instruction.x, y: instruction.y };
    }

    if (instruction.type === "reference") {
        const reference = resolve(instructions, instruction.refId);
        return {
            x: instruction.x + reference.x,
            y: instruction.y + reference.y,
        };
    }

    if (instruction.type === "between") {
        const reference1 = resolve(instructions, instruction.refId1);
        const reference2 = resolve(instructions, instruction.refId2);
        return {
            x: (reference1.x + reference2.x) / 2,
            y: (reference1.y + reference2.y) / 2,
        };
    }

    throw Error(`Unsupported instruction ${instruction}`);
}
