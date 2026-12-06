import { buildAdjacencyMap } from "./shared";

export default function (input: string): number {
    const adjacency = buildAdjacencyMap(input);
    const removed = new Set<number>();
    let currentLayer = new Set<number>(adjacency.keys().filter((k) => adjacency.get(k)!.size <= 3));
    while (currentLayer.size > 1) {
        for (const node of currentLayer) {
            removed.add(node);
        }

        const nextLayer = new Set<number>();
        for (const node of currentLayer) {
            for (const neighbour of adjacency.get(node)!) {
                if (!removed.has(neighbour)) {
                    nextLayer.add(neighbour);
                }
            }
        }
        currentLayer = nextLayer;
    }

    return currentLayer.values().next().value!;
}
