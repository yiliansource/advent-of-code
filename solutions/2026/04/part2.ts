import { minInstructions } from "./shared";

export default function (input: string): number {
    return minInstructions(input.replace(/\s+/g, ""));
}
