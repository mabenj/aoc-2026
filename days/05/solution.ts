import { memoize, sum } from "../../lib/utils";

export function part1(input: string) {
    ButtonOperations.FourDigits = false;
    const buttons = input.split(" ").map(ButtonOperations.parse);
    const numbers = new Set([0]);

    for (const permutation of permutationsWithRepetitions(buttons, 3)) {
        let display = 0;
        for (const button of permutation) {
            display = button.operation(display);
        }
        numbers.add(display);
    }

    return sum([...numbers]);
}

export function part2(input: string) {
    ButtonOperations.FourDigits = true;
    const buttons = input.split(" ").map(ButtonOperations.parse);
    const numbers = new Set([0]);

    for (let n = 1; n <= buttons.length; n++) {
        for (const permutation of permutationsWithRepetitions(buttons, n)) {
            let display = 0;
            for (const button of permutation) {
                display = button.operation(display);
            }
            numbers.add(display);
        }
    }

    return sum([...numbers]);
}

function permutationsWithRepetitions(buttons: ButtonOperation[], n: number) {
    const result: ButtonOperation[][] = [];
    const current: ButtonOperation[] = [];

    const backtrack = () => {
        if (current.length === n) {
            result.push([...current]);
            return;
        }

        for (const button of buttons) {
            current.push(button);
            backtrack();
            current.pop();
        }
    };

    backtrack();
    return result;
}

type ButtonOperation = {
    type: "append" | "multiply" | "divide" | "replace" | "octal" | "backspace";
    operation: (display: number) => number;
};

class ButtonOperations {
    public static FourDigits = false;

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
            operation: memoize((display) => {
                const result = Number(`${display}${digits}`);
                if (ButtonOperations.FourDigits && result > 9999) {
                    return display;
                }
                return result;
            }),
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
            operation: memoize((display) => {
                const result = display * factor;
                if (ButtonOperations.FourDigits && result > 9999) {
                    return display;
                }
                return result;
            }),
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
            operation: memoize((display) => {
                const result = Number(
                    display.toString().replaceAll(searchValue, replaceValue),
                );
                if (ButtonOperations.FourDigits && result > 9999) {
                    return display;
                }
                return result;
            }),
        };
    }

    // [oct]
    private static tryParseOctal(button: string): ButtonOperation | null {
        if (button !== "[oct]") {
            return null;
        }
        return {
            type: "octal",
            operation: memoize((display) => {
                const result = Number(display.toString(8));
                if (ButtonOperations.FourDigits && result > 9999) {
                    return display;
                }
                return result;
            }),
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
