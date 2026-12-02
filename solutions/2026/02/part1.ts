export default function (input: string): number {
    return input.split("").reduce(([l, t], c) => {
        const i = "roygbv".indexOf(c);
        return [i, i <= l ? t + (6 - l) + i : t + (i - l)]
    }, [0, 0])[1];
}
