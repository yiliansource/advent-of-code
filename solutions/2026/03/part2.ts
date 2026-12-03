export default function (input: string): number {
    const grid = input.split("\n").map((l) => l.split(""));
    const isTree = (i: number, j: number) => grid[j]?.[i] === "#";
    let count = 0;
    for (let y = 0; y < grid.length - 1; y++) {
        for (let x = 0; x < grid[y].length - 1; x++) {
            if (!isTree(x, y)) continue;
            for (let dy = 0; dy < grid.length - y; dy++) {
                for (let dx = 1; dx < grid[y].length - x; dx++) {
                    if (!isTree(x + dx, y + dy)) continue;
                    if (isTree(x - dy, y + dx) && isTree(x + dx - dy, y + dx + dy)) {
                        count++;
                    }
                }
            }
        }
    }
    return count;
}
