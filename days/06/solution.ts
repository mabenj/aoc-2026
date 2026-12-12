import { bfs, memoize, toLines } from "../../lib/utils";

type Light = {
    id: number;
    neighborIds: number[];
};

export function part1(input: string) {
    const graph = getLightGraph(toLines(input));
    const borderIds = [
        ...graph.keys().filter((id) => graph.get(id)!.length < 4),
    ];

    const distanceToBorderMemoized = memoize((start: number) =>
        distanceToBorder(graph, borderIds, start),
    );

    for (const lightId of graph.keys()) {
        const neighbors = graph.get(lightId)!;
        if (neighbors.length < 4) {
            // border light, can't be the middle point
            continue;
        }

        let lastDistance: number | null = null;
        let isMiddle = true;
        for (const neighbor of neighbors) {
            const distance = distanceToBorderMemoized(neighbor);
            if (lastDistance != null && lastDistance !== distance) {
                isMiddle = false;
                break;
            }
            lastDistance = distance;
        }
        if (isMiddle) {
            return lightId;
        }
    }

    return undefined;
}

export function part2(input: string) {
    return undefined;
}

function getLightGraph(lines: string[]): Map<number, number[]> {
    const map = new Map<number, number[]>();

    const addNeighborsToMap = (id: number, ...neighbors: number[]) => {
        const neighborArray = map.get(id) ?? [];
        neighborArray.push(...neighbors);
        map.set(id, [...new Set(neighborArray)]);
    };

    const parseLight = (line: string): Light => {
        const [id, connections] = line.split("-");
        const neighbors = connections.split(",");
        return {
            id: Number(id),
            neighborIds: neighbors.map(Number),
        };
    };

    for (const light of lines.map(parseLight)) {
        addNeighborsToMap(light.id, ...light.neighborIds);
        for (const neighborId of light.neighborIds) {
            addNeighborsToMap(neighborId, light.id);
        }
    }

    return map;
}

function distanceToBorder(
    graph: Map<number, number[]>,
    borderIds: number[],
    startId: number,
) {
    const distances: number[] = [];
    for (const borderId of borderIds) {
        distances.push(bfs(graph, startId, borderId));
    }
    return Math.min(...distances);
}
