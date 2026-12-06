import { toGrid } from "../../lib/utils";

type Point = { x: number; y: number };
type Square = {
    topLeft: Point;
    size: number;
};
type Vector = {
    dx: number;
    dy: number;
};

export function part1(input: string) {
    const grid = toGrid(input);

    const squares = [] as Square[];
    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            squares.push(...getAlignedSquares(grid, { x: column, y: row }));
        }
    }

    return squares.length;
}

export function part2(input: string) {
    const grid = toGrid(input);

    let count = 0;
    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            count += countSquares(grid, { x: column, y: row });
        }
    }
    return count;
}

function getAlignedSquares(grid: string[][], point: Point) {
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

function countSquares(grid: string[][], point: Point) {
    const { x, y } = point;
    if (grid[y][x] !== "#") {
        return 0;
    }
    const height = grid.length;
    const width = grid[0].length;

    let count = 0;
    for (let dx = 1; x + dx < width; dx++) {
        for (let dy = 0; y + dy < height; dy++) {
            if (checkForSquare(grid, { dx: x, dy: y }, { dx, dy })) {
                count++;
            }
        }
    }

    return count;
}

function checkForSquare(grid: string[][], start: Vector, direction: Vector) {
    // first corner
    if (grid[start.dy]?.[start.dx] !== "#") {
        return false;
    }

    // second corner
    let vectorSum = sum(start, direction);
    if (grid[vectorSum.dy]?.[vectorSum.dx] !== "#") {
        return false;
    }

    // third corner
    direction = rotateClockwise90(direction);
    vectorSum = sum(vectorSum, direction);
    if (grid[vectorSum.dy]?.[vectorSum.dx] !== "#") {
        return false;
    }

    // fourth corner
    direction = rotateClockwise90(direction);
    vectorSum = sum(vectorSum, direction);
    if (grid[vectorSum.dy]?.[vectorSum.dx] !== "#") {
        return false;
    }

    return true;
}

function rotateClockwise90(vector: Vector) {
    const result: Vector = {
        dx: -vector.dy,
        dy: vector.dx,
    };
    return result;
}

function sum(vector1: Vector, vector2: Vector) {
    const result: Vector = {
        dx: vector1.dx + vector2.dx,
        dy: vector1.dy + vector2.dy,
    };
    return result;
}
