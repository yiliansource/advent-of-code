import { expect } from "chai";

import solver from "./part2.js";

export function sampleInput() {
    const input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;
    expect(solver(input)).to.equal(35332647);
}
