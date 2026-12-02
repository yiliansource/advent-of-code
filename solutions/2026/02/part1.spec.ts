import { expect } from "chai";

import solver from "./part1.js";

export function sampleInput1() {
    const input = `obbvb`;
    expect(solver(input)).to.equal(16);
}

export function sampleInput2() {
    const input = `roygbv`;
    expect(solver(input)).to.equal(11);
}

export function sampleInput3() {
    const input = `vbgyor`;
    expect(solver(input)).to.equal(30);
}

export function sampleInput4() {
    const input = `vvvvvv`;
    expect(solver(input)).to.equal(35);
}
