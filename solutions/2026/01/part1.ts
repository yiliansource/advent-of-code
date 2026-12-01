export default function (input: string): number {
    return input
        .split("\n")
        .map(Number)
        .reduce((acc, cur) => acc.set(cur, (acc.get(cur) || 0) + 1), new Map<number, number>())
        .entries()
        .toArray()
        .toSorted(([_a, a], [_b, b]) => b - a)
        .slice(0, 3)
        .reduce((acc, cur) => acc * cur[0], 1);
}
