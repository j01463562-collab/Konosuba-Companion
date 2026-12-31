// Weather, seasons and feasts. All out of the date: the same day always has the same sky, on every device and after every swipe.
import { dice } from './core.js';

const MONTHS = [['October', 31], ['November', 30], ['December', 31], ['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30]];
const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** Day 1 is Monday, 1 October. Day 0 is the day before. */
export function dateOf(day) {
  let n = day - 1, y = 0; while (n < 0) { n += 365; y--; } while (n >= 365) { n -= 365; y++; } let m = 0; while (n >= MONTHS[m][1]) { n -= MONTHS[m][1]; m++; }
  return { week: WEEK[(((day - 1) % 7) + 7) % 7], d: n + 1, m, month: MONTHS[m][0], year: y + 1, season: ['autumn', 'autumn', 'winter', 'winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn'][m] };
}
export const saidDate = (day) => { const t = dateOf(day); return `${t.week}, ${t.d} ${t.month}`; };
export const SKIES = { clear: ['☀️', 'Clear'], fair: ['🌤️', 'Fair'], cloud: ['☁️', 'Overcast'], rain: ['🌧️', 'Rain'], storm: ['⛈️', 'Thunderstorm'], fog: ['🌫️', 'Fog'], wind: ['🍃', 'Windy'], snow: ['🌨️', 'Snow'], frost: ['❄️', 'Hard frost'], heat: ['🥵', 'Heat'] };
const ODDS = { autumn: 'clear fair fair cloud cloud rain rain fog wind', winter: 'clear cloud cloud snow snow snow frost frost fog', spring: 'clear fair fair cloud rain rain wind', summer: 'clear clear clear fair fair heat heat rain storm' };
const TOLD = [['snow', /\b(?:it(?:['’]s| is) snowing|snow(?:flakes)? (?:is |are )?(?:fall|com)\w*|falling snow|snowstorm|blizzard)\b/i], ['storm', /\b(?:thunder(?:storm)?|lightning flash\w*|the storm)\b/i], ['rain', /\b(?:it(?:['’]s| is) raining|the rain\b|rain (?:drums|falls|runs|patters|hammers)|pouring rain|drizzl\w+)/i], ['fog', /\b(?:the fog|thick fog|the mist)\b/i], ['heat', /\b(?:sweltering|the heat (?:lies|stands|shimmers))\b/i]];
/** What the last reply says about the sky counts more than the dice. Under a roof, in a dungeon or in heaven there is none. */
export function skyOf(f, text = '') {
  if (!f?.head) return null; const spot = f.place?.name || ''; if (/^(?:White Room|Archive|Heaven)/.test(spot)) return null;
  const t = dateOf(f.head.day); for (const [k, re] of TOLD) if (re.test(text)) return { k, icon: SKIES[k][0], name: SKIES[k][1], season: t.season, told: true };
  const L = ODDS[t.season].split(' '), k = L[Math.floor(dice(`sky|${f.head.day}`) * L.length)]; return { k, icon: SKIES[k][0], name: SKIES[k][1], season: t.season, told: false };
}
/** The year in Axel. Month and day; the ones with a star are the books', the rest is this world's. */
export const FEASTS = [
  [10, 1, 'The day Kazuma arrived', 'Nobody celebrates it but Aqua, who expects a present.'], [10, 21, 'Cabbage harvest', 'They fly in from the west, ten thousand eris each. Bring a net and a shield. ★'], [11, 11, 'Lantern evening', 'The orphans carry turnips with faces through the town. The turnips are beaten first.'],
  [11, 25, 'First Snow Sprite', 'Whoever sees one first is stood a drink; whoever kills one kneels. ★'], [12, 24, 'The Holy Night', 'Eris’s church sings. The Axis branch sings louder.'], [1, 1, 'New Year', 'The Guild closes for four hours. It is a record.'], [2, 14, 'Day of chocolates', 'Imported by people from Japan. Dust has got none for nine years running.'],
  [3, 20, 'The thaw', 'The canal is let in again; everything lost in autumn comes by.'], [10, 31, 'Tax day', 'A siren, and every adventurer in town discovers business elsewhere. ★'], [5, 5, 'Day of the horse', 'The stables are swept, and one apologises to the horses.'], [6, 15, 'Tomato week', 'Red, ripe, and quick on their feet.'],
  [7, 30, 'Festival of thanks', 'Two churches, two goddesses, one town square, and no sleep for days. ★'], [8, 8, 'Night of the lake', 'Boats with candles, one for everybody who isn’t there.'], [8, 30, 'Pike run', 'The season’s pike comes flying over the hills, sword first.'], [9, 12, 'Apple truce', 'For one day the Church of Eris and the Axis branch share a stall. By noon it’s two stalls.'], [9, 29, 'The Guild’s stock-taking', 'Luna counts everything. One lowers one’s voice.'],
];
const at = (m, d) => { let n = 0; for (const [name, len] of MONTHS) { if (MONTHS.findIndex((x) => x[0] === name) === (m + 2) % 12) return n + d; n += len; } return n; };
/** The next feasts from this day on: [{ in: days, name, text, date }] */
export function feastsFrom(day, count = 4) {
  const now = ((((day - 1) % 365) + 365) % 365) + 1; return FEASTS.map(([m, d, name, text]) => { const n = at(m, d); return { in: (n - now + 365) % 365, name, text, date: `${d} ${MONTHS[(m + 2) % 12][0]}` }; }).sort((a, b) => a.in - b.in).slice(0, count);
}
/** One short line for the narrator, so that the rain in the panel is the rain in the story. */
export function skyLine(f, text = '') { const s = skyOf(f, text), t = skyOf({ ...f, head: { ...f.head, day: f.head.day + 1 } }); return s ? `[Weather, for the narrator, unless the scene needs another: Day ${f.head.day} ${s.name.toLowerCase()}; Day ${f.head.day + 1} ${t.name.toLowerCase()}.]` : ''; }
