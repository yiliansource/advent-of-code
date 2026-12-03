import { expect } from "chai";

import solver from "./part1.js";

export function sampleInputOneSquare() {
    const inputs = [
        `#...#
.....
.....
.....
#...#`,
        `.#..#
.....
.....
.#..#
.....`,
        `.....
.....
.##..
.##..
.....`,
        `#.###
.##.#
##.##
.#.#.
.##.#`,
    ];
    for (const input of inputs) expect(solver(input)).to.equal(1);
}

export function sampleInputTwoSquares() {
    const inputs = [
        `#..#
.##.
.##.
#..#`,
        `#...#
.....
..#.#
.....
#.#.#`,
        `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
        `.##..
.##.#
.....
#.##.
..##.`,
    ];
    for (const input of inputs) expect(solver(input)).to.equal(2);
}

export function sampleInputFiveSquares() {
    const input = `#.#.#
.....
#.#.#
.....
#.#.#`;
    expect(solver(input)).to.equal(5);
}

export function sampleInputThirtySquares() {
    const input = `#####
#####
#####
#####
#####`;
    expect(solver(input)).to.equal(30);
}
