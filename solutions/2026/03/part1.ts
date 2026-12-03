export default function (input: string): number {
    const grid = input.split("\n").map((l) => l.split(""));
    let count = 0;
    for (let y = 0; y < grid.length - 1; y++) {
        for (let x = 0; x < grid[y].length - 1; x++) {
            if (grid[y][x] !== "#") continue;
            for (let w = 1; w < grid[y].length - x; w++) {
                if (grid[y][x + w] !== "#") continue;
                if (y + w >= grid.length) continue;
                if (grid[y + w][x] === "#" && grid[y + w][x + w] === "#") {
                    count++;
                }
            }
        }
    }
    return count;
}
