export default function (input: string): string {
    const match = input.match(/Seed: (\w+)\nPassword start: (\d+)\nPassword length: (\d+)/);
    if (!match) throw new Error("malformed input");
    const seed = match[1];
    const [start, length] = [Number(match[2]) + 100000000000000, Number(match[3])];

    const L = seed.length;
    function f(n: number): string {
        if (n < L) {
            return seed[n];
        } else {
            const N = Math.ceil((-1 + Math.sqrt(1 + 8 * (n - L + 1))) / 2);
            const start = L + (N * (N - 1)) / 2;
            const k = n - start;
            return f(2 * N - 2 - k);
        }
    }

    return [...Array(length).keys()].map((j) => f(start - 1 + j)).join("");
}
