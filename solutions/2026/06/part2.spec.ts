import { expect } from "chai";

import solver from "./part2.js";

export function sampleInput() {
    const input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
    const targets = new Map([
        [1, [11, 20]],
        [2, [10, 22]],
        [3, [12, 20]],
    ] as [number, [number, number]][]);
    expect(solver(input, targets, 7)).to.equal("12,22");
}
