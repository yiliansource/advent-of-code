export default function (input: string): string {
    const match = input.match(/Seed: (\w+)\nPassword start: (\d+)\nPassword length: (\d+)/);
    if (!match) throw new Error("malformed input");
    const seed = match[1];
    const [start, length] = match.slice(2).map(Number);

    let word = seed;
    for (let N = 1; word.length < start + length; N++) {
        word += word
            .split("")
            .slice(N - 1, 2 * N - 1)
            .reverse()
            .join("");
    }
    return word.slice(start - 1, start + length - 1);
}
