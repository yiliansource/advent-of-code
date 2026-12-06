export type Instruction =
    | { t: "push"; v: number }
    | { t: "mul"; v: number }
    | { t: "div"; v: number }
    | { t: "map"; a: number; b: number }
    | { t: "oct" }
    | { t: "bksp" };

export function applyInstruction(inst: Instruction, v: number): number {
    switch (inst.t) {
        case "push":
            return Number(String(v) + String(inst.v));
        case "mul":
            return v * inst.v;
        case "div":
            return Math.floor(v / inst.v);
        case "map":
            return Number(String(v).replace(new RegExp(String(inst.a), "g"), String(inst.b)));
        case "oct":
            return Number(v.toString(8));
        case "bksp":
            return Math.floor(v / 10);
    }
}

export function parseInstructions(str: string): Instruction[] {
    return [...str.matchAll(/\[([^\]]+)\]/g)]
        .map((m) => m[1])
        .map((s) => {
            for (const rule of rules) {
                const match = s.match(rule.regex);
                if (match) return rule.parse(match);
            }
            console.log(s);
            throw new Error("invalid button format");
        });
}

const rules: {
    regex: RegExp;
    parse: (m: RegExpMatchArray) => Instruction;
}[] = [
    {
        regex: /^(\d+)$/,
        parse: (m) => ({ t: "push", v: Number(m[1]) }),
    },
    {
        regex: /^\*(\d+)$/,
        parse: (m) => ({ t: "mul", v: Number(m[1]) }),
    },
    {
        regex: /^\/(\d+)$/,
        parse: (m) => ({ t: "div", v: Number(m[1]) }),
    },
    {
        regex: /^(\d+)->(\d+)$/,
        parse: (m) => ({ t: "map", a: Number(m[1]), b: Number(m[2]) }),
    },
    {
        regex: /^oct$/,
        parse: (m) => ({ t: "oct" }),
    },
    {
        regex: /^bksp$/,
        parse: (m) => ({ t: "bksp" }),
    },
];
