// The level library as shipped. data/*.json in the source keeps full deals, proofs and credits; players only need
// each board's shape and each level's seed, because generateDeal rebuilds the same deal every time. The build packs
// it with packLibrary and the game opens it with unpackLibrary.
export const levelSeed = id => (0x4c534d4a + Math.imul(id, 0x9e3779b1)) >>> 0;
const code = n => { if (!Number.isInteger(n) || n < 0 || n > 60) throw Error('Coordinate out of range'); return String.fromCharCode(n < 26 ? 97 + n : n < 52 ? 39 + n : n - 4); };
const value = c => c >= 97 ? c - 97 : c >= 65 ? c - 39 : c + 4;
export function packLibrary(levels, layouts) {
  const used = new Set(levels.map(l => l.layoutId));
  // Boards no level uses are kept only if the Daily or the endless levels can pick them.
  const kept = layouts.filter(l => used.has(l.id) || (l.tileCount >= 60 && l.layers >= 2)), index = new Map(kept.map((l, i) => [l.id, i]));
  return { version: 2, layouts: kept.map(l => [l.id, l.layers, l.positions.map(p => code(p.x) + code(p.y) + code(p.z)).join('')]),
    levels: levels.flatMap(l => [index.get(l.layoutId), l.difficulty, (l.seed - levelSeed(l.id)) >>> 0]) };
}
export function unpackLibrary(data) {
  if (data?.version !== 2 || !data.levels?.length || data.levels.length % 3 || !data.layouts?.length) throw Error('The level library is missing.');
  const layouts = data.layouts.map(([id, layers, packed]) => { let positions; return { id, layers, tileCount: packed.length / 3,
    // Decoded only when a board is opened; most of the library never is in one sitting.
    get positions() { return positions ??= Array.from({ length: packed.length / 3 }, (_, i) => ({ x: value(packed.charCodeAt(i * 3)), y: value(packed.charCodeAt(i * 3 + 1)), z: value(packed.charCodeAt(i * 3 + 2)) })); } }; });
  const levels = Array.from({ length: data.levels.length / 3 }, (_, i) => ({ id: i + 1, layoutId: layouts[data.levels[i * 3]].id, difficulty: data.levels[i * 3 + 1], seed: (levelSeed(i + 1) + data.levels[i * 3 + 2]) >>> 0 }));
  return { levels, layouts };
}
