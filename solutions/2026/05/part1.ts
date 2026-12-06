import { applyInstruction, parseInstructions } from "./shared";

export default function (input: string): number {
    const instructions = parseInstructions(input);

    const seen = new Set<number>([0]);
    let nodes = new Set<number>([0]);
    for (let k = 1; k <= 3; k++) {
        let newNodes = new Set<number>();
        for (const value of nodes) {
            for (const inst of instructions) {
                const newValue = applyInstruction(inst, value);
                if (!seen.has(newValue)) {
                    newNodes.add(newValue);
                    seen.add(newValue);
                }
            }
        }
        nodes = newNodes;
    }

    return seen.values().reduce((acc, cur) => acc + cur, 0);
}

