import { expect } from "chai";

import solver from "./part2.js";

export function sampleInputOneSquare() {
    const inputs = [
        `#...#
.....
.....
.....
#...#`,
        `.#...
....#
.....
#....
...#.`,
        `..#..
.....
#...#
.....
..#..`,
        `....#..
.......
#......
.......
......#
.......
..#....`,
    ];
    for (const input of inputs) expect(solver(input)).to.equal(1);
}

export function sampleInputSixSquares() {
    const inputs = [
        `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
        `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
    ];
    for (const input of inputs) expect(solver(input)).to.equal(6);
}

export function sampleInputFiveSquares() {
    const input = `#.###
.##.#
##.##
.#.#.
.##.#`;
    expect(solver(input)).to.equal(5);
}

export function sampleInput196Squares() {
    const input = `#######
#######
#######
#######
#######
#######
#######`;
    expect(solver(input)).to.equal(196);
}
