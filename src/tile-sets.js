// The Modern tile set: [image in assets/modern, spoken name] for each face, indexed by value - 1.
// Any flower matches any flower and any season any season, so each of those groups shares one picture.
const same = face => [face, face, face, face];
export const MODERN_FACES = {
  dot: [['witch-hat', 'Witch’s hat'], ['jack-o-lantern', 'Pumpkin'], ['crystal-ball', 'Crystal ball'], ['old-key', 'Key'], ['mushroom', 'Mushroom'], ['four-leaf-clover', 'Clover'], ['black-cat', 'Black cat'], ['skull', 'Skull'], ['gem-stone', 'Gem']],
  bamboo: [['rocket', 'Rocket'], ['ringed-planet', 'Planet'], ['alien-monster', 'Alien'], ['robot', 'Robot'], ['high-voltage', 'Lightning'], ['crescent-moon', 'Moon'], ['fire', 'Fire'], ['cactus', 'Cactus'], ['trophy', 'Trophy']],
  char: [['doughnut', 'Doughnut'], ['cherries', 'Cherries'], ['watermelon', 'Watermelon'], ['avocado', 'Avocado'], ['pizza', 'Pizza'], ['soft-ice-cream', 'Ice cream'], ['pineapple', 'Pineapple'], ['hamburger', 'Burger'], ['strawberry', 'Strawberry']],
  wind: [['anchor', 'Anchor'], ['sailboat', 'Sailboat'], ['octopus', 'Octopus'], ['tropical-fish', 'Fish']],
  dragon: [['crown', 'Crown'], ['guitar', 'Guitar'], ['snowflake', 'Snowflake']],
  flower: same(['sunflower', 'Sunflower']),
  season: same(['rainbow', 'Rainbow'])
};
// The Patterns set: bold geometric tiles drawn by scripts/generate-pattern-tiles.mjs into assets/patterns.
const named = names => names.map(name => [name.toLowerCase().replace(/ /g, '-'), name]);
export const PATTERN_FACES = {
  dot: named(['Target', 'Fans', 'Slant', 'Chevrons', 'Checks', 'Half moons', 'Waves', 'Dots', 'Petals']),
  bamboo: named(['Diamonds', 'Triangles', 'Sunburst', 'Stripes', 'Pluses', 'Arches', 'Rings', 'Frames', 'Leaves']),
  char: named(['Zigzag', 'Hourglass', 'Scales', 'Star', 'Cross', 'Eye', 'Pinwheel', 'Bricks', 'Heart']),
  wind: named(['Spiral', 'Honeycomb', 'Phases', 'Mountains']),
  dragon: named(['Drops', 'Pills', 'Quarters']),
  flower: same(['bloom', 'Bloom']),
  season: same(['sunrise', 'Sunrise'])
};
export const TILE_SETS = { pictures: { path: './assets/modern/', type: '.webp', faces: MODERN_FACES }, patterns: { path: './assets/patterns/', type: '.svg', faces: PATTERN_FACES } };
