import { applyInstruction, parseInstructions } from "./shared";

export default function (input: string): number {
    const instructions = parseInstructions(input);

    const seen = new Set<number>();
    function op(n: number): void {
        for (const inst of instructions) {
            const on = applyInstruction(inst, n);
            if (on < 10000 && !seen.has(on)) {
                seen.add(on);
                op(on);
            }
        }
    }
    op(0);

    return seen.values().reduce((acc, cur) => acc + cur, 0);
}

