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

const SHAPES: Direction[][] = [
    [Direction.UP, Direction.DOWN],
    [Direction.LEFT, Direction.RIGHT],
    [Direction.RIGHT, Direction.DOWN],
    [Direction.LEFT, Direction.DOWN],
    [Direction.UP, Direction.RIGHT],
    [Direction.UP, Direction.LEFT],
];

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
    input
        .split("\n")
        .forEach((l, j) => {
            l.split("").forEach((c, i) => {
                connections.set(vec2Key([i, j]), symbolToDirections(c));
            });
        });

    const traceCount = [...connections.values()].filter(dirs => dirs === null || dirs.length > 0).length;

    function border(pos: Vec2, d: Direction): Border {
        const key = vec2Key(vec2Add(pos, OFFSETS[d]));
        if (!connections.has(key)) return "blocked";
        const neighbour = connections.get(key)!;
        if (neighbour === null) return "unknown";
        return neighbour.includes(opposite(d)) ? "connected" : "blocked";
    }

    const log: string[] = [];
    function set(pos: Vec2, directions: Direction[]) {
        connections.set(vec2Key(pos), directions);
        log.push(vec2Key(pos));
    }
    function undo(m: number) {
        while (log.length > m) connections.set(log.pop()!, null);
    }

    function closesSmallLoop(pos: Vec2): boolean {
        let prev = pos;
        let cur = vec2Add(pos, OFFSETS[connections.get(vec2Key(pos))![0]]);
        let length = 1;
        while (vec2Key(cur) !== vec2Key(pos)) {
            const dirs = connections.get(vec2Key(cur));
            if (!dirs) return false;
            const next = dirs
                .map((d) => vec2Add(cur, OFFSETS[d]))
                .find((n) => vec2Key(n) !== vec2Key(prev))!;
            prev = cur;
            cur = next;
            length++;
        }
        return length < traceCount;
    }

    function f(pos: Vec2): boolean {
        if (connections.get(vec2Key(pos)) !== null) return true;
        const borders = ALL_DIRECTIONS.map((d) => border(pos, d));
        const connected = borders.filter((b) => b === "connected").length;
        const blocked = borders.filter((b) => b === "blocked").length;
        if (connected > 2 || blocked > 2) return false;
        if (connected !== 2 && blocked !== 2) return true;
        const directions =
            connected === 2
                ? ALL_DIRECTIONS.filter((d) => borders[d] === "connected")
                : ALL_DIRECTIONS.filter((d) => borders[d] !== "blocked");
        set(pos, directions);
        if (closesSmallLoop(pos)) return false;
        for (const dir of ALL_DIRECTIONS) {
            if (!f(vec2Add(pos, OFFSETS[dir]))) return false;
        }
        return true;
    }

    for (const [key, dirs] of connections) {
        if (dirs === null && !f(parseVec2(key))) throw new Error("board has no solution");
    }

    const order = [...connections.keys()].map(parseVec2);

    function search(index: number): boolean {
        while (index < order.length && connections.get(vec2Key(order[index])) !== null) index++;
        if (index === order.length) return true;

        const pos = order[index];
        const borders = ALL_DIRECTIONS.map((d) => border(pos, d));
        for (const shape of SHAPES) {
            const fits = ALL_DIRECTIONS.every(
                (d) => borders[d] === "unknown" || (borders[d] === "connected") === shape.includes(d),
            );
            if (!fits) continue;

            const mark = log.length;
            set(pos, shape);
            const ok =
                !closesSmallLoop(pos) &&
                ALL_DIRECTIONS.every((d) => f(vec2Add(pos, OFFSETS[d]))) &&
                search(index + 1);
            if (ok) return true;
            undo(mark);
        }
        return false;
    }

    if (!search(0)) throw new Error("no single loop found");

    let total = 0;
    for (const [key, dirs] of connections) {
        if (!dirs || dirs.length === 0) continue;
        const [i, j] = parseVec2(key);
        total += BASE_TIME[[...dirs].sort().join(",")] * (1 + j + 1000 * i);
    }
    return total;
}