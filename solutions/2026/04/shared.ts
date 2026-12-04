export function minInstructions(s: string): number {
    const N = s.length;
    for (let p = 1; p <= N; p++) {
        const first: (string | undefined)[] = new Array(p);
        let ok = true;
        for (let j = 0; j < N; j++) {
            const c = s[j];
            if (c === "?") continue;
            const r = j % p;
            if (first[r] === undefined) {
                first[r] = c;
            } else if (first[r] !== c) {
                ok = false;
                break;
            }
        }
        if (ok) return p;
    }
    return 1;
}
