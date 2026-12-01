import { expect } from "chai";

import solver from "./part2.js";

export function sampleInput() {
    const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
    expect(solver(input)).to.equal(193050);
}
