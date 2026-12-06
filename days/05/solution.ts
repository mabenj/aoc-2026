import { memoize, sum } from "../../lib/utils";

export function part1(input: string) {
    const buttons = input.split(" ").map(ButtonOperations.parse);
    const numbers = new Set([0]);

    for (const button1 of buttons) {
        for (const button2 of buttons) {
            for (const button3 of buttons) {
                const result = button3.operation(
                    button2.operation(button1.operation(0)),
                );
                numbers.add(result);
            }
        }
    }

    return sum([...numbers]);
}

export function part2(input: string) {
    return undefined;
}

type ButtonOperation = {
    type: "append" | "multiply" | "divide" | "replace" | "octal" | "backspace";
    operation: (display: number) => number;
};

class ButtonOperations {
    static parse(button: string): ButtonOperation {
        const operation =
            ButtonOperations.tryParseAppend(button) ??
            ButtonOperations.tryParseMultiply(button) ??
            ButtonOperations.tryParseDivide(button) ??
            ButtonOperations.tryParseReplace(button) ??
            ButtonOperations.tryParseOctal(button) ??
            ButtonOperations.tryParseBackspace(button);

        if (!operation) {
            throw new Error(`Unknown button: ${button}`);
        }
        return operation;
    }

    // [A]
    private static tryParseAppend(button: string): ButtonOperation | null {
        const matches = /^\[(\d+)\]$/.exec(button);
        if (!matches) {
            return null;
        }
        const digits = matches[1];
        return {
            type: "append",
            operation: memoize((display) => Number(`${display}${digits}`)),
        };
    }

    // [*A]
    private static tryParseMultiply(button: string): ButtonOperation | null {
        const matches = /^\[\*(\d+)\]$/.exec(button);
        if (!matches) {
            return null;
        }
        const factor = Number(matches[1]);
        return {
            type: "multiply",
            operation: memoize((display) => display * factor),
        };
    }

    // [/A]
    private static tryParseDivide(button: string): ButtonOperation | null {
        const matches = /^\[\/(\d+)\]$/.exec(button);
        if (!matches) {
            return null;
        }
        const divisor = Number(matches[1]);
        return {
            type: "divide",
            operation: memoize((display) => Math.floor(display / divisor)),
        };
    }

    // [A->B]
    private static tryParseReplace(button: string): ButtonOperation | null {
        const matches = /^\[(\d+)->(\d+)\]$/.exec(button);
        if (!matches) {
            return null;
        }
        const [, searchValue, replaceValue] = matches;
        return {
            type: "replace",
            operation: memoize((display) =>
                Number(
                    display.toString().replaceAll(searchValue, replaceValue),
                ),
            ),
        };
    }

    // [oct]
    private static tryParseOctal(button: string): ButtonOperation | null {
        if (button !== "[oct]") {
            return null;
        }
        return {
            type: "octal",
            operation: memoize((display) => Number(display.toString(8))),
        };
    }

    // [bksp]
    private static tryParseBackspace(button: string): ButtonOperation | null {
        if (button !== "[bksp]") {
            return null;
        }
        return {
            type: "backspace",
            operation: memoize((display) =>
                Number(display.toString().slice(0, -1)),
            ),
        };
    }
}
