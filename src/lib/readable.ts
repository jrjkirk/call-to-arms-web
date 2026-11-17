/**
 * A colour that's safe to use as TEXT on our dark panels.
 *
 * Club-night colours are chosen by each club (an Age of Sigmar purple read
 * 4.0:1) and the vibe colours were picked for bars (Competitive red read
 * 4.3:1), so as text they can fall under the 4.5:1 that small text needs.
 * This lightens a colour toward white just far enough to reach 4.5:1 on the
 * given background, keeping its hue; one that already passes comes back
 * unchanged. Bars and swatches keep the club's exact colour; only text uses
 * this.
 */
const cache = new Map<string, string>();

function channels(hex: string): [number, number, number] | null {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
    if (!m) return null;
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance([r, g, b]: [number, number, number]): number {
    const f = (c: number) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a: [number, number, number], b: [number, number, number]): number {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

const toHex = (c: [number, number, number]) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

export function readable(color: string | null | undefined, bg = '#13161e', min = 4.5): string {
    if (!color) return 'var(--color-accent)';
    const key = `${color}|${bg}|${min}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const fg = channels(color);
    const back = channels(bg);
    // Not a plain hex (a CSS variable, say): leave it as given.
    if (!fg || !back) return color;
    let out = fg;
    for (let t = 0; t <= 1 && contrast(out, back) < min; t += 0.04) {
        out = [fg[0] + (255 - fg[0]) * t, fg[1] + (255 - fg[1]) * t, fg[2] + (255 - fg[2]) * t];
    }
    const result = out === fg ? color : toHex(out);
    cache.set(key, result);
    return result;
}
