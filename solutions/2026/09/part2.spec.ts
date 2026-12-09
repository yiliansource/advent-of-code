import { expect } from "chai";

import solver from "./part2.js";

export function sampleInput1() {
    const input = `...#..
......
F...F.
L..7..
......
...#..`;
    expect(solver(input)).to.equal(662985);
}

export function sampleInput2() {
    const input = `F7F-7F7F-7
|||FJ||L7|
||||FJL-J|
|LJLJF---J
L--7#L---7
F--JF-7F7|
|F7#L7||||
|||F7|LJLJ
|||||L---7
LJLJL----J`;
    expect(solver(input)).to.equal(2663193);
}

