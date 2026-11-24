/** All integers in a string. Note "3-5" yields [3, -5]. */
export const ints = (s: string) => (s.match(/-?\d+/g) ?? []).map(Number);

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export const lines = (input: string) => input.split("\n");

export const grid = (input: string) => lines(input).map((l) => [...l]);
