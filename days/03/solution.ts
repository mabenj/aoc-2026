import { toGrid } from "../../lib/utils";

type Vector = {
    dx: number;
    dy: number;
};

export function part1(input: string) {
    const grid = toGrid(input);

    let count = 0;
    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            count += countSquaresAligned(grid, { dx: column, dy: row });
        }
    }

    return count;
}

export function part2(input: string) {
    const grid = toGrid(input);

    let count = 0;
    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            count += countSquaresRotated(grid, { dx: column, dy: row });
        }
    }
    return count;
}

function countSquaresAligned(grid: string[][], start: Vector) {
    const { dx, dy } = start;
    const topLeft = grid[dy][dx];
    if (topLeft !== "#") {
        return 0;
    }
    const height = grid.length;
    const width = grid[0].length;

    let count = 0;
    let size = 1;
    while (dx + size < width && dy + size < height) {
        const topRight = grid[dy][dx + size];
        const bottomRight = grid[dy + size][dx + size];
        const bottomLeft = grid[dy + size][dx];

        if (topRight === "#" && bottomRight === "#" && bottomLeft === "#") {
            count++;
        }

        size++;
    }

    return count;
}

function countSquaresRotated(grid: string[][], start: Vector) {
    const { dx: x, dy: y } = start;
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
