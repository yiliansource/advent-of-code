import { buildAdjacencyMap } from "./shared";

type Vec2 = [number, number];
type Mat2 = [[number, number], [number, number]];

export const vecAdd = ([ax, ay]: Vec2, [bx, by]: Vec2): Vec2 => [ax + bx, ay + by];
export const vecSub = ([ax, ay]: Vec2, [bx, by]: Vec2): Vec2 => [ax - bx, ay - by];
export const vecScale = ([x, y]: Vec2, k: number): Vec2 => [k * x, k * y];
export const vecEq = ([ax, ay]: Vec2, [bx, by]: Vec2): boolean => ax === bx && ay === by;

export const matFromCols = ([ax, ay]: Vec2, [bx, by]: Vec2): Mat2 => [
    [ax, bx],
    [ay, by],
];
export const matDet = ([[a, b], [c, d]]: Mat2): number => a * d - b * c;
export const matAdj = ([[a, b], [c, d]]: Mat2): Mat2 => [
    [d, -b],
    [-c, a],
];
export const matVecMul = ([[a, b], [c, d]]: Mat2, [x, y]: Vec2): Vec2 => [a * x + b * y, c * x + d * y];
export const matMul = (m: Mat2, [[e, f], [g, h]]: Mat2): Mat2 => {
    const [p, q] = matVecMul(m, [e, g]);
    const [r, s] = matVecMul(m, [f, h]);
    return [
        [p, r],
        [q, s],
    ];
};
export const matScale = ([[a, b], [c, d]]: Mat2, k: number): Mat2 => [
    [k * a, k * b],
    [k * c, k * d],
];
export const matInv = (m: Mat2): Mat2 | null => {
    const D = matDet(m);
    return D === 0 ? null : matScale(matAdj(m), 1 / D);
};

export const solveLinearMap = (a: Vec2, b: Vec2, a2: Vec2, b2: Vec2): Mat2 | null => {
    const A = matFromCols(a, b);
    const D = matDet(A);
    if (D === 0) return null;
    const [[p, q], [r, s]] = matMul(matFromCols(a2, b2), matAdj(A));
    const div = (x: number) => Math.round(x / D) + 0; // + 0 turns -0 into 0
    return [
        [div(p), div(q)],
        [div(r), div(s)],
    ];
};

function bfs(graph: Map<number, Set<number>>, root: number): Map<number, number> {
    const q: number[] = [];
    const seen = new Set<number>();
    const dist = new Map<number, number>();

    seen.add(root);
    q.push(root);
    dist.set(root, 0);

    while (q.length > 0) {
        const v = q.shift()!;
        const d = dist.get(v)!;
        for (const w of graph.get(v)!) {
            if (!seen.has(w)) {
                seen.add(w);
                dist.set(w, d + 1);
                q.push(w);
            }
        }
    }

    return dist;
}

const defaultTargets = new Map([
    [1, [47, 30]],
    [2, [29, 59]],
    [3, [56, 35]],
] as [number, Vec2][]);

export default function (input: string, targets = defaultTargets, target = 2026): string {
    const adjacency = buildAdjacencyMap(input);
    const n = Math.sqrt(adjacency.size);

    const corners = adjacency
        .keys()
        .filter((k) => adjacency.get(k)!.size === 2)
        .toArray();
    const c1 = corners[0];
    const d1s = bfs(adjacency, c1);
    const c2 = corners.filter((c) => d1s.get(c) === n - 1)[0];
    const d2s = bfs(adjacency, c2);

    function localCoords(node: number): Vec2 {
        const d1 = d1s.get(node)!;
        const d2 = d2s.get(node)!;
        return [(d1 + d2 - n + 1) / 2, (d1 - d2 + n - 1) / 2];
    }

    const [p1, p2, p3] = [1, 2, 3].map(localCoords);
    const [pt1, pt2, pt3] = [1, 2, 3].map((n) => targets.get(n)!);

    const M = solveLinearMap(vecSub(p2, p1), vecSub(p3, p1), vecSub(pt2, pt1), vecSub(pt3, pt1));
    if (!M) throw new Error();
    return vecAdd(pt1, matVecMul(M, vecSub(localCoords(target), p1))).join(",");
}
