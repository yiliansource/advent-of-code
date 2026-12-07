type Vec2 = [number, number];

export default function (input: string): string {
    const positions = new Map<string, Vec2>();
    const resolvers = new Map<string, () => Vec2>();

    function resolve(c: string): Vec2 {
        let p = positions.get(c);
        if (!p) {
            p = resolvers.get(c)!();
            positions.set(c, p);
        }
        return p;
    }

    for (const line of input.split("\n")) {
        const atMatch = line.match(/^(\w+) is at ([+-]?\d+),([+-]?\d+)$/);
        if (atMatch) {
            const [, c, x, y] = atMatch;
            positions.set(c, [Number(x), Number(y)]);
            continue;
        }

        const fromMatch = line.match(/^(\w+) is ([+-]?\d+),([+-]?\d+) from (\w+)$/);
        if (fromMatch) {
            const [, c, dx, dy, o] = fromMatch;
            resolvers.set(c, () => {
                const p = resolve(o);
                return [p[0] + Number(dx), p[1] + Number(dy)];
            });
            continue;
        }

        const betweenMatch = line.match(/^(\w+) is between (\w+) and (\w+)$/);
        if (betweenMatch) {
            const [, c, c1, c2] = betweenMatch;
            resolvers.set(c, () => {
                const p1 = resolve(c1);
                const p2 = resolve(c2);
                return [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
            });
            continue;
        }

        throw new Error(`malformed line: ${line}`);
    }

    return resolve("SHOVEL").join(",");
}
