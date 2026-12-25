// Draws the Patterns tile set: node scripts/generate-pattern-tiles.mjs. Every face has its own motif, and
// neighbouring motifs never share a background, so colour and shape both tell tiles apart.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PATTERN_FACES } from '../src/tile-sets.js';
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../assets/patterns');
const N = '#1f2a5a', C = '#ff5a4f', M = '#ffb627', T = '#0f9d94', P = '#ff8fb8', S = '#35a7ff', V = '#7a4be0', W = '#fff6e6', K = '#23202b', G = '#3fb950';
const W0 = 48, H0 = 64, range = n => Array.from({ length: n }, (_, i) => i);
const circle = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, ring = (x, y, r, s, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const rect = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`, shape = (d, f) => `<path d="${d}" fill="${f}"/>`, line = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const spin = (n, x, y, s) => range(n).map(i => `<g transform="rotate(${i * 360 / n} ${x} ${y})">${s(i)}</g>`).join('');
const grid = (cols, rows, f) => range(rows).flatMap(r => range(cols).map(c => f(c, r))).join('');
const star = (x, y, n, a, b, f) => shape('M' + range(n * 2).map(i => { const r = i % 2 ? b : a, t = Math.PI * i / n - Math.PI / 2; return `${(x + r * Math.cos(t)).toFixed(2)} ${(y + r * Math.sin(t)).toFixed(2)}`; }).join('L') + 'Z', f);
const hex = (x, y, r, f) => shape('M' + range(6).map(i => `${(x + r * Math.cos(Math.PI * i / 3)).toFixed(2)} ${(y + r * Math.sin(Math.PI * i / 3)).toFixed(2)}`).join('L') + 'Z', f);
const heart = 'M24 54C4 38 2 26 6 19C11 11 21 13 24 22C27 13 37 11 42 19C46 26 44 38 24 54Z';
const motifs = {
  target: [N, circle(24, 32, 21, C) + circle(24, 32, 15, W) + circle(24, 32, 9, M) + circle(24, 32, 4, N)],
  fans: [M, [[0, 0], [24, 0], [0, 32], [24, 32]].map(([x, y], i) => shape(`M${x} ${y}h24a24 32 0 0 1 -24 32Z`, [C, N, N, C][i])).join('')],
  slant: [W, range(7).map(i => shape(`M${i * 20 - 60} 64L${i * 20 + 4} 0h10L${i * 20 - 50} 64Z`, [T, C][i % 2])).join('')],
  chevrons: [P, range(4).map(i => line(`M-2 ${22 + i * 17}L24 ${4 + i * 17}L50 ${22 + i * 17}`, [N, W][i % 2], 8)).join('')],
  checks: [W, grid(3, 4, (c, r) => (c + r) % 2 ? '' : rect(c * 16, r * 16, 16, 16, K))],
  'half-moons': [T, shape('M4 28a20 20 0 0 1 40 0Z', W) + shape('M4 36a20 20 0 0 0 40 0Z', M)],
  waves: [S, range(4).map(i => line(`M-4 ${10 + i * 15}q7 -10 14 0t14 0t14 0t14 0`, [W, N][i % 2], 6)).join('')],
  dots: [C, grid(3, 4, (c, r) => circle(8 + c * 16, 8 + r * 16, 5, W))],
  petals: [V, spin(4, 24, 32, () => shape('M24 32C12 24 14 10 24 6C34 10 36 24 24 32Z', P)) + circle(24, 32, 5, M)],
  diamonds: [K, [12, 32, 52].map((y, i) => shape(`M24 ${y - 13}L42 ${y}L24 ${y + 13}L6 ${y}Z`, [M, C, S][i])).join('')],
  triangles: [G, grid(2, 3, (c, r) => shape(`M${c * 24 + 2} ${r * 21 + 20}L${c * 24 + 12} ${r * 21 + 3}L${c * 24 + 22} ${r * 21 + 20}Z`, (c + r) % 2 ? N : W))],
  sunburst: [M, spin(12, 24, 32, i => shape('M24 32L18.500 -12H29.500Z', i % 2 ? W : C)) + circle(24, 32, 9, N)],
  stripes: [W, range(4).map(i => rect(0, i * 16, 48, 8, [N, C, M, T][i])).join('')],
  pluses: [T, [[14, 14], [34, 32], [14, 50]].map(([x, y], i) => rect(x - 11, y - 4, 22, 8, [W, M, W][i]) + rect(x - 4, y - 11, 8, 22, [W, M, W][i])).join('')],
  arches: [W, [[22, C], [16, M], [10, S], [4, N]].map(([r, f]) => shape(`M${24 - r} 64V${34}a${r} ${r} 0 0 1 ${2 * r} 0V64Z`, f)).join('')],
  rings: [N, ring(18, 24, 13, M, 6) + ring(30, 40, 13, P, 6)],
  frames: [C, rect(5, 7, 38, 50, W) + rect(11, 15, 26, 34, N) + rect(17, 23, 14, 18, M)],
  leaves: [W, [[24, 0], [0, 0], [24, 32], [0, 32]].map(([x, y], i) => shape(i % 3 ? `M${x + 2} ${y + 30}V${y + 14}Q${x + 2} ${y + 2} ${x + 22} ${y + 2}V${y + 18}Q${x + 22} ${y + 30} ${x + 2} ${y + 30}Z` : `M${x + 22} ${y + 30}V${y + 14}Q${x + 22} ${y + 2} ${x + 2} ${y + 2}V${y + 18}Q${x + 2} ${y + 30} ${x + 22} ${y + 30}Z`, G)).join('')],
  zigzag: [N, [8, 24, 40].map((x, i) => line(`M${x} -2l-6 11l12 11l-12 11l12 11l-12 11l12 11`, [M, W, M][i], 5)).join('')],
  hourglass: [P, shape('M4 5H44L24 32L44 59H4L24 32Z', C) + circle(24, 32, 6, W)],
  scales: [T, range(5).map(r => range(4).map(c => { const x = c * 16 + (r % 2 ? 0 : 8) - 4, y = 60 - r * 14; return circle(x, y, 9.5, W) + circle(x, y, 6, T); }).join('')).reverse().join('')],
  star: [S, star(24, 32, 5, 24, 10.5, W) + star(24, 33, 5, 12, 5.2, C)],
  cross: [V, line('M9 14L39 50M39 14L9 50', M, 11) + circle(24, 32, 4, V)],
  eye: [M, shape('M2 32Q24 6 46 32Q24 58 2 32Z', W) + circle(24, 32, 11, V) + circle(24, 32, 5, K)],
  pinwheel: [W, spin(4, 24, 32, i => shape('M24 32V10L44 10Z', [V, S, V, S][i]))],
  bricks: [C, range(5).map(r => range(3).map(c => rect(c * 26 - (r % 2 ? 13 : 0) + 1.5, r * 13 + 1, 23, 10, r % 2 ? M : W, 2)).join('')).join('')],
  heart: [N, shape(heart, P) + `<g transform="translate(12 17) scale(.5)">${shape(heart, C)}</g>`],
  spiral: [G, line('M24 32a4 4 0 0 1 8 0a9 9 0 0 1 -18 0a13.500 13.500 0 0 1 27 0a18 18 0 0 1 -36 0', W, 5)],
  honeycomb: [K, [[24, 32], [24, 9], [24, 55], [4, 20.500], [44, 20.500], [4, 43.500], [44, 43.500]].map(([x, y], i) => hex(x, y, 12, i ? M : W)).join('')],
  phases: [V, circle(24, 12, 9, W) + circle(24, 32, 9, W) + circle(29, 32, 8, V) + circle(24, 52, 9, W) + shape('M24 43a9 9 0 0 1 0 18Z', V)],
  mountains: [S, circle(35, 15, 7, M) + shape('M-6 64L18 22L42 64Z', N) + shape('M18 22L10 36L16 33L20 37L26 36Z', W) + shape('M18 64L36 34L56 64Z', T)],
  drops: [W, [[14, 6], [34, 22], [14, 36]].map(([x, y]) => shape(`M${x} ${y}C${x + 5} ${y + 8} ${x + 9} ${y + 11} ${x + 9} ${y + 16}a9 9 0 0 1 -18 0C${x - 9} ${y + 11} ${x - 5} ${y + 8} ${x} ${y}Z`, S)).join('')],
  pills: [K, [4, 19, 34].map((x, i) => rect(x, [6, 20, 6][i], 10, [40, 38, 52][i], [P, S, G][i], 5)).join('')],
  quarters: [W, shape('M0 0H24V32A24 32 0 0 1 0 0Z', V) + shape('M48 0V32H24A24 32 0 0 1 48 0Z', M) + shape('M0 64V32H24A24 32 0 0 1 0 64Z', M) + shape('M48 64H24V32A24 32 0 0 1 48 64Z', V)],
  bloom: [W, spin(8, 24, 32, () => `<ellipse cx="24" cy="17" rx="6.500" ry="11" fill="${P}"/>`) + circle(24, 32, 8, M)],
  sunrise: [N, shape('M4 44a20 20 0 0 1 40 0Z', M) + shape('M12 44a12 12 0 0 1 24 0Z', C) + rect(4, 48, 40, 3.500, M) + rect(10, 54, 28, 3.500, C) + spin(5, 24, 44, () => '') + [[24, 8, 24, 18], [6, 18, 12, 25], [42, 18, 36, 25]].map(([a, b, c, d]) => line(`M${a} ${b}L${c} ${d}`, W, 4)).join('')]
};
const names = [...new Set(Object.values(PATTERN_FACES).flat().map(([file]) => file))];
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
for (const name of names) {
  const [background, body] = motifs[name];
  fs.writeFileSync(path.join(out, name + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W0} ${H0}" width="${W0 * 4}" height="${H0 * 4}"><clipPath id="c"><rect width="${W0}" height="${H0}" rx="7"/></clipPath><g clip-path="url(#c)">${rect(0, 0, W0, H0, background)}${body}</g></svg>`);
}
console.log(names.length + ' patterns');
