export function buildAdjacencyMap(input: string): Map<number, Set<number>> {
    const adjacency = new Map<number, Set<number>>();
    function link(a: number, b: number) {
        let s = adjacency.get(a);
        if (!s) adjacency.set(a, (s = new Set()));
        s.add(b);
    }

    for (const line of input.split("\n")) {
        const [fromS, toList] = line.split("-");
        const from = Number(fromS);
        for (const toS of toList.split(",")) {
            const to = Number(toS);
            link(from, to);
            link(to, from);
        }
    }

    return adjacency;
}
