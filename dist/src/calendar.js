// Seasons, holidays and weather by the player's local date, with the same dates as Solitower (its src/ui/calendar.ts).
// Looks only: nothing here touches levels, daily puzzles or saves.

const DAY = 86400000;
const two = n => String(n).padStart(2, '0');
const key = (y, m, d) => `${y}-${two(m)}-${two(d)}`;

/** The player's local date as YYYY-MM-DD (not the UTC date Daily scores use). */
export const localDay = (date = new Date()) => key(date.getFullYear(), date.getMonth() + 1, date.getDate());

function parts(day) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!m) throw new RangeError('Expected YYYY-MM-DD');
  const [y, mo, d] = m.slice(1).map(Number), t = Date.UTC(y, mo - 1, d);
  if (y < 1583 || y > 4099 || new Date(t).toISOString().slice(0, 10) !== day) throw new RangeError('Invalid date');
  return [y, mo, d, t];
}

/** Western Easter Sunday (Gregorian). */
export function easterSunday(y) {
  const f = Math.floor, a = y % 19, b = f(y / 100), c = y % 100, d = f(b / 4), e = b % 4, x = f((b + 8) / 25);
  const g = f((b - x + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = f(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const n = h + l - 7 * f((a + 11 * h + 22 * l) / 451) + 114;
  return key(y, f(n / 31), (n % 31) + 1);
}

/** UK June solstice days, 2024–2040 (US Naval Observatory, converted to Europe/London). Outside it: no Midsummer scene. */
const UK_SOLSTICE = {
  2024: 20, 2025: 21, 2026: 21, 2027: 21, 2028: 20, 2029: 21, 2030: 21, 2031: 21, 2032: 20,
  2033: 21, 2034: 21, 2035: 21, 2036: 20, 2037: 21, 2038: 21, 2039: 21, 2040: 20,
};


/** Today's holiday scene, if any. Fixed spring celebrations take precedence over the Easter window. */
export function holidayFor(day = localDay()) {
  const [y, m, d, t] = parts(day), md = m * 100 + d, within = (lo, hi) => md >= lo && md <= hi;
  const fromEaster = (t - parts(easterSunday(y))[3]) / DAY;
  if (within(428, 504)) return 'may-day';
  // St George's Day (23 April) and the three days before it (owner, 0.4.27). Where it overlaps Easter, both: the eggs
  // and the flag (owner, 0.4.28), Easter Sunday included.
  if (within(420, 423)) return fromEaster >= -14 && fromEaster <= 7 ? 'easter-st-georges' : 'st-georges-day';
  if (fromEaster === -47) return 'pancake-day';
  if (fromEaster >= -14 && fromEaster <= 7) return 'easter';
  if (m === 6 && UK_SOLSTICE[y] && Math.abs(d - UK_SOLSTICE[y]) <= 3) return 'midsummer';
  if (within(729, 804)) return 'yorkshire-day';
  if (within(915, 929)) return 'harvest-home';
  if (within(1017, 1031)) return 'halloween';
  if (within(1101, 1106)) return 'bonfire-night';
  if (within(1212, 1230)) return 'christmas';
  if (md === 1231 || md <= 102) return 'hogmanay';
  return null;
}

/**
 * The UK dates of the March equinox, June solstice, September equinox and December solstice, 2024–2050 (owner, 0.4.98:
 * seasons start on these, not on the 1st of the month). Worked out with Meeus's method and converted to Europe/London
 * time; the June column agrees with UK_SOLSTICE above. Other years use 20 March, 21 June, 22 September, 21 December.
 */
const UK_SEASON_STARTS = {
  2024: [20, 20, 22, 21], 2025: [20, 21, 22, 21], 2026: [20, 21, 23, 21], 2027: [20, 21, 23, 22], 2028: [20, 20, 22, 21],
  2029: [20, 21, 22, 21], 2030: [20, 21, 23, 21], 2031: [20, 21, 23, 22], 2032: [20, 20, 22, 21], 2033: [20, 21, 22, 21],
  2034: [20, 21, 22, 21], 2035: [20, 21, 23, 22], 2036: [20, 20, 22, 21], 2037: [20, 21, 22, 21], 2038: [20, 21, 22, 21],
  2039: [20, 21, 23, 22], 2040: [20, 20, 22, 21], 2041: [20, 21, 22, 21], 2042: [20, 21, 22, 21], 2043: [20, 21, 23, 22],
  2044: [19, 20, 22, 21], 2045: [20, 20, 22, 21], 2046: [20, 21, 22, 21], 2047: [20, 21, 23, 21], 2048: [19, 20, 22, 21],
  2049: [20, 20, 22, 21], 2050: [20, 21, 22, 21],
};
export const seasonOf = (day = localDay()) => {
  const [y, m, d] = parts(day), [spring, summer, autumn, winter] = UK_SEASON_STARTS[y] ?? [20, 21, 22, 21];
  const md = m * 100 + d;
  return md < 300 + spring || md >= 1200 + winter ? 'winter' : md < 600 + summer ? 'spring' : md < 900 + autumn ? 'summer' : 'autumn';
};

/** Snow cover is seasonal, not tied to whether falling weather effects are enabled. */
export function winterScenery(day = localDay()) {
  const holiday = holidayFor(day);
  return seasonOf(day) === 'winter' || holiday === 'christmas' || holiday === 'hogmanay';
}

function seedOf(text) {
  let n = 2166136261;
  for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619);
  n = Math.imul(n ^ (n >>> 16), 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
  return (n ^ (n >>> 16)) >>> 0;
}
/**
 * Weather days are never more than 5 days apart from September to May (owner, 0.4.97: "5 days max"), so at most 4
 * clear days sit between them.
 */
export const MAX_CLEAR_DAYS = 4;
const wetOf = season => (season === 'winter' ? 'snow' : 'rain');
/**
 * Weather comes in spells (owner, 0.4.97: "winter seasons would have had more snow together"). The chance of weather
 * today depends on yesterday: after a wet day it often carries on, after a clear day it may start. Winter is the
 * wettest: about 5 days in 10 snow, in spells of about 3 days. Autumn about 4 in 10, spring about 3 in 10.
 */
const SPELLS = {
  winter: { start: 0.33, stay: 0.68 },
  autumn: { start: 0.27, stay: 0.58 },
  spring: { start: 0.22, stay: 0.5 },
};
/**
 * Picked once per local date, from the date alone, so it's the same for everyone and fixed in advance: the walk starts
 * each 1 September (the day before counts as clear), so the answer never depends on when you look. Summer stays dry.
 */
export function weatherFor(day = localDay()) {
  const [y, m, , t] = parts(day);
  if (seasonOf(day) === 'summer') return 'clear';
  let at = Date.UTC(m >= 9 ? y : y - 1, 8, 1), dry = 0, w = 'clear';
  for (; at <= t; at += DAY) {
    const d = new Date(at).toISOString().slice(0, 10);
    // The Christmas scene (12–30 December) has winter weather, even before the solstice (owner, 0.4.99).
    const season = holidayFor(d) === 'christmas' ? 'winter' : seasonOf(d);
    // Summer (until the September equinox) is dry and doesn't count towards the gap.
    if (season === 'summer') { w = 'clear'; dry = 0; continue; }
    const p = SPELLS[season], roll = seedOf('sth-weather-v2:' + d) / 0x100000000;
    // Christmas Eve, Christmas Day and Boxing Day always snow (owner, 0.4.100: "that wintry feel").
    const whiteChristmas = d.slice(5) >= '12-24' && d.slice(5) <= '12-26';
    w = whiteChristmas || roll < (w === 'clear' ? p.start : p.stay) || dry >= MAX_CLEAR_DAYS ? wetOf(season) : 'clear';
    dry = w === 'clear' ? dry + 1 : 0;
  }
  return w;
}

/** The scene picture for today: a holiday's scene, or the season's (Pancake Day in March has its spring version). */
export function sceneFor(day = localDay()) {
  const h = holidayFor(day);
  if (h) return `./assets/scenes/${h === 'pancake-day' && parts(day)[1] === 3 ? 'pancake-day-spring' : h}.webp`;
  return `./assets/scenes/${seasonOf(day)}.webp`;
}

/** Nights when a matched pair lets off fireworks. */
export const fireworksNight = (day = localDay()) => ['bonfire-night', 'hogmanay'].includes(holidayFor(day));

let today;
/** Everything the screen needs for one day, worked out once: the picture, what is falling, and how a match bursts. */
export function scenery(day = localDay()) {
  if (today?.day === day) return today;
  const fireworks = fireworksNight(day);
  return today = { day, scene: sceneFor(day), weather: fireworks ? 'clear' : weatherFor(day), burst: fireworks ? 'fireworks' : winterScenery(day) ? 'snow' : 'sparks' };
}
