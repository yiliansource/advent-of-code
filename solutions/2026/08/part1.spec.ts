import { expect } from "chai";

import solver from "./part1.js";

export function sampleInput() {
    const input = `Seed: abcde
Password start: 60
Password length: 8`;
    expect(solver(input)).to.equal("dceacbed");
}
