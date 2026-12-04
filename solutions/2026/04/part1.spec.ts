import { expect } from "chai";

import solver from "./part1.js";

export function sampleInput() {
    const input = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;
    expect(solver(input)).to.equal(16);
}

export function allLegible() {
    const input = `rgbrgbrgbr`;
    expect(solver(input)).to.equal(3);
}

export function sample2() {
    const input = `?rv`;
    expect(solver(input)).to.equal(2);
}

export function sample3() {
    const input = `o??v???y`;
    expect(solver(input)).to.equal(5);
}

export function sample4() {
    const input = `??bg?v??`;
    expect(solver(input)).to.equal(4);
}

export function sample5() {
    const input = `??b?????`;
    expect(solver(input)).to.equal(1);
}