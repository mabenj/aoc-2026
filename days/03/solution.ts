import { toGrid } from "../../lib/utils";

type Point = { x: number; y: number };
type Square = {
    topLeft: Point;
    size: number;
};

export function part1(input: string) {
    const grid = toGrid(input);

    const squares = [] as Square[];
    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            squares.push(...getSquares(grid, { x: column, y: row }));
        }
    }

    return squares.length;
}

export function part2(input: string) {
    return undefined;
}

function getSquares(grid: string[][], point: Point) {
    const { x, y } = point;
    const topLeft = grid[y][x];
    if (topLeft !== "#") {
        return [];
    }
    const height = grid.length;
    const width = grid[0].length;

    const squares = [] as Square[];
    let size = 1;
    while (x + size < width && y + size < height) {
        const topRight = grid[y][x + size];
        const bottomRight = grid[y + size][x + size];
        const bottomLeft = grid[y + size][x];

        if (topRight === "#" && bottomRight === "#" && bottomLeft === "#") {
            squares.push({ topLeft: point, size });
        }

        size++;
    }

    return squares;
}
