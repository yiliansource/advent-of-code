export default function (input: string): number {
    const s = input.split("");
    let l = 0,
        t = 0;
    while (s.length > 0) {
        let ci = 0,
            cl = 0,
            ct = 0;
        for (let i = 0; i < s.length; i++) {
            const j = "roygbv".indexOf(s[i]);
            const nt = j <= l ? t + (6 - l) + j : t + (j - l);
            if (nt > ct) {
                ci = i;
                cl = j;
                ct = nt;
            }
        }
        s.splice(ci, 1);
        l = cl;
        t = ct;
    }
    return t;
}
