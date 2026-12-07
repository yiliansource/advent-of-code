type Equation = { coeffs: Map<string, bigint>; rhs: bigint };

function gcd(a: bigint, b: bigint): bigint {
    if (a < 0n) a = -a;
    if (b < 0n) b = -b;
    while (b) [a, b] = [b, a % b];
    return a;
}

function normalize(eq: Equation) {
    let g = eq.rhs;
    for (const c of eq.coeffs.values()) g = gcd(g, c);
    if (g > 1n) {
        for (const [v, c] of eq.coeffs) eq.coeffs.set(v, c / g);
        eq.rhs /= g;
    }
}

function eliminate(row: Equation, pivot: Equation, v: string) {
    const a = pivot.coeffs.get(v)!;
    const b = row.coeffs.get(v);
    if (!b) return;
    for (const [u, c] of row.coeffs) row.coeffs.set(u, a * c);
    row.rhs *= a;
    for (const [u, c] of pivot.coeffs) {
        const n = (row.coeffs.get(u) ?? 0n) - b * c;
        if (n === 0n) row.coeffs.delete(u);
        else row.coeffs.set(u, n);
    }
    row.rhs -= b * pivot.rhs;
    normalize(row);
}

function solve(equations: Equation[]): Map<string, number> {
    const pivots = new Map<string, Equation>();

    for (const eq of equations) {
        const row: Equation = { coeffs: new Map(eq.coeffs), rhs: eq.rhs };

        for (const v of [...row.coeffs.keys()]) {
            const p = pivots.get(v);
            if (p) eliminate(row, p, v);
        }

        const next = row.coeffs.keys().next();
        if (next.done) {
            if (row.rhs !== 0n) throw new Error();
            continue;
        }

        const v = next.value;
        for (const p of pivots.values()) eliminate(p, row, v);
        pivots.set(v, row);
    }

    const result = new Map<string, number>();
    for (const [v, row] of pivots) {
        if (row.coeffs.size === 1) {
            result.set(v, Number(row.rhs) / Number(row.coeffs.get(v)!));
        }
    }
    return result;
}

export default function (input: string): string {
    const xEqs: Equation[] = [];
    const yEqs: Equation[] = [];

    for (const line of input.split("\n")) {
        const atMatch = line.match(/^(\w+) is at ([+-]?\d+),([+-]?\d+)$/);
        if (atMatch) {
            const [, c, x, y] = atMatch;
            xEqs.push({ coeffs: new Map([[c, 1n]]), rhs: BigInt(x) });
            yEqs.push({ coeffs: new Map([[c, 1n]]), rhs: BigInt(y) });
            continue;
        }

        const fromMatch = line.match(/^(\w+) is ([+-]?\d+),([+-]?\d+) from (\w+)$/);
        if (fromMatch) {
            const [, c, dx, dy, o] = fromMatch;
            xEqs.push({
                coeffs: new Map([
                    [c, 1n],
                    [o, -1n],
                ]),
                rhs: BigInt(dx),
            });
            yEqs.push({
                coeffs: new Map([
                    [c, 1n],
                    [o, -1n],
                ]),
                rhs: BigInt(dy),
            });
            continue;
        }

        const betweenMatch = line.match(/^(\w+) is between (\w+) and (\w+)$/);
        if (betweenMatch) {
            const [, c, c1, c2] = betweenMatch;
            xEqs.push({
                coeffs: new Map([
                    [c, 2n],
                    [c1, -1n],
                    [c2, -1n],
                ]),
                rhs: 0n,
            });
            yEqs.push({
                coeffs: new Map([
                    [c, 2n],
                    [c1, -1n],
                    [c2, -1n],
                ]),
                rhs: 0n,
            });
            continue;
        }

        throw new Error(`malformed line: ${line}`);
    }

    const xs = solve(xEqs);
    const ys = solve(yEqs);

    return [xs.get("X"), ys.get("X")].join(",");
}
