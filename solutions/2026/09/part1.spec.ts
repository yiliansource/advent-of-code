import { expect } from "chai";

import solver from "./part1.js";

export function sampleInput1() {
    const input = `...#..
......
F...F.
L..7..
......
...#..`;
    expect(solver(input)).to.equal(290521);
}

export function sampleInput2() {
    const input = `F-7
|#|
L-J`;
    expect(solver(input)).to.equal(50104);
}

export function sampleInput3() {
    const input = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;
    expect(solver(input)).to.equal(1853455);
}

