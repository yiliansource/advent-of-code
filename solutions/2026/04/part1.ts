import { minInstructions } from "./shared";

export default function (input: string): number {
    return input
        .split("\n")
        .map(minInstructions)
        .reduce((acc, cur) => acc + cur, 0);
}
