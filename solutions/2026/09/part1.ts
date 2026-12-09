enum Direction {
    UP,
    RIGHT,
    DOWN,
    LEFT,
}
type Vec2 = [number, number];

const ALL_DIRECTIONS = [Direction.UP, Direction.RIGHT, Direction.DOWN, Direction.LEFT];
const OFFSETS: Record<Direction, Vec2> = {
    [Direction.UP]: [0, -1],
    [Direction.RIGHT]: [1, 0],
    [Direction.DOWN]: [0, 1],
    [Direction.LEFT]: [-1, 0],
};

function opposite(d: Direction): Direction {
    return (d + 2) % 4;
}

const BASE_TIME: Record<string, number> = {
    "0,2": 2, // |
    "1,3": 3, // -
    "1,2": 5, // F
    "2,3": 7, // 7
    "0,1": 11, // L
    "0,3": 13, // J
};

type Border = "connected" | "blocked" | "unknown";

function parseVec2(s: string): Vec2 {
    return s.split(",").map(Number) as Vec2;
}
function vec2Key(v: Vec2): string {
    return v.join(",");
}
function vec2Add(a: Vec2, b: Vec2): Vec2 {
    return [a[0] + b[0], a[1] + b[1]];
}

function symbolToDirections(c: string): Direction[] | null {
    switch (c) {
        case "#":
            return [];
        case "|":
            return [Direction.UP, Direction.DOWN];
        case "-":
            return [Direction.LEFT, Direction.RIGHT];
        case "F":
            return [Direction.RIGHT, Direction.DOWN];
        case "7":
            return [Direction.LEFT, Direction.DOWN];
        case "L":
            return [Direction.UP, Direction.RIGHT];
        case "J":
            return [Direction.UP, Direction.LEFT];
    }
    return null;
}

export default function (input: string): number {
    const connections = new Map<string, Direction[] | null>();
    input.split("\n").forEach((l, j) => {
        l.split("").forEach((c, i) => {
            connections.set(vec2Key([i, j]), symbolToDirections(c));
        });
    });

    function border(pos: Vec2, d: Direction): Border {
        const key = vec2Key(vec2Add(pos, OFFSETS[d]));
        if (!connections.has(key)) return "blocked";
        const neighbour = connections.get(key)!;
        if (neighbour === null) return "unknown";
        return neighbour.includes(opposite(d)) ? "connected" : "blocked";
    }

    function f(pos: Vec2): void {
        if (connections.get(vec2Key(pos)) !== null) return;
        const borders = ALL_DIRECTIONS.map((d) => border(pos, d));
        const connected = borders.filter((b) => b === "connected").length;
        const blocked = borders.filter((b) => b === "blocked").length;
        if (connected !== 2 && blocked !== 2) return;
        const directions =
            connected === 2
                ? ALL_DIRECTIONS.filter((d) => borders[d] === "connected")
                : ALL_DIRECTIONS.filter((d) => borders[d] !== "blocked");
        connections.set(vec2Key(pos), directions);
        for (const dir of ALL_DIRECTIONS) {
            const newPos = vec2Add(pos, OFFSETS[dir]);
            f(newPos);
        }
    }

    for (const [key, dirs] of connections) {
        if (dirs === null) f(parseVec2(key));
    }

    let total = 0;
    for (const [key, dirs] of connections) {
        if (!dirs || dirs.length === 0) continue;
        const [i, j] = parseVec2(key);
        total += BASE_TIME[[...dirs].sort().join(",")] * (1 + j + 1000 * i);
    }
    return total;
}
