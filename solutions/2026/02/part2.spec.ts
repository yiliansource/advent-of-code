import { expect } from "chai";

import solver from "./part2.js";

export function sampleInput1() {
    const input = `rybryb`;
    expect(solver(input)).to.equal(32);
}

export function sampleInput2() {
    const input = `vrvbvg`;
    expect(solver(input)).to.equal(33);
}

export function sampleInput3() {
    const input = `groovyyoyo`;
    expect(solver(input)).to.equal(55);
}

export function sampleInput4() {
    const input = `roygbvroygbvroygbv`;
    expect(solver(input)).to.equal(103);
}
