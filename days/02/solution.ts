const WAYPOINTS = "roygbv";

export function part1(input: string) {
    const instructions = input.split("");

    let distance = 0;
    let wpIndex = 0; // i.e., waypoint red (r)

    for (const instruction of instructions) {
        do {
            distance++;
            wpIndex = (wpIndex + 1) % WAYPOINTS.length;
        } while (WAYPOINTS[wpIndex] !== instruction);
    }

    return distance;
}

export function part2(input: string) {
    return undefined;
}

function waypointDistance(fromWp: string, toWp: string) {
    let distance = 0;
    let wpIndex = WAYPOINTS.indexOf(fromWp);

    do {
        distance++;
        wpIndex = (wpIndex + 1) % WAYPOINTS.length;
    } while (WAYPOINTS[wpIndex] !== toWp);

    return distance;
}
