import { expect } from "chai";

import solver from "./part1.js";

export function sampleInput() {
    const input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
    expect(solver(input)).to.equal(6);
}
