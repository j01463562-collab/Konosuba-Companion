// A closer look at the same chat: the player's card, bonds, where they have been, whom they have met, what the Chronicle has printed, and the numbers that achievements are made of.
// As in core.js nothing is remembered from last time. Everything follows from the messages, so a swipe takes back what it gave.
import { PEOPLE } from './data.js';
import { CAST, SPOTS, SLOTS } from './world-data.js';
import { plain, placeOf, readHeader } from './core.js';


const RECORD = /^[ \t>*_]*\[Axel Chronicle[ \t]*\|[ \t]*([^|\n]{2,60})\|[ \t]*([^|\n]{2,120})\|[ \t]*([^\n]{2,1500})\][ \t*_]*$/gim;
const BOND = /([A-Z][\w'’. -]{1,40}?)\s*◆\s*(-?\d{1,4})\s*([+-]\s*\d{1,3})?(?:\s*♥\s*(\d{1,3}))?/g;
export function readRecords(text) {
  return [...String(text ?? '').matchAll(RECORD)].map((m) => { const [what, ...rest] = m[3].split(/\s*\|\s*/); return { date: m[1].trim(), title: m[2].trim(), what: what.trim(), world: rest.join(' ').replace(/^The world:\s*/i, '').trim() }; });
}
/** "Ori | human | Thief, Level 4 — skills: Steal, Sense Foe" in whatever order a model writes it. */
export function readIdentity(s, standing = '', condition = '') {
  const parts = String(s || '').split(/\s*\|\s*/).map((x) => x.trim()).filter(Boolean), all = parts.join(' | '), r = { name: parts[0] || '', parts: parts.slice(1), level: 0, job: '', race: '', skills: [], tags: [], gear: [], state: '' };
  const lv = /\b(?:Level|Lv\.?)\s*(\d{1,3})/i.exec(all); if (lv) r.level = +lv[1];
  for (const c of ['Arch-?wizard', 'Arch-?priest', 'Sword ?master', 'Dragon Knight', 'Adventurer', 'Warrior', 'Knight', 'Crusader', 'Thief', 'Archer', 'Ranger', 'Wizard', 'Mage', 'Priest', 'Cleric', 'Creator', 'Berserker', 'Bard', 'Dancer', 'Assassin']) { const m = new RegExp(`\\b${c}\\b`, 'i').exec(parts.slice(1).join(' | ')); if (m) { r.job = m[0][0].toUpperCase() + m[0].slice(1); break; } }
  const rc = /\b(human|elf|half-elf|dwarf|beastfolk|merfolk|demon|succubus|vampire|lich|dullahan|undead|fallen angel|angel|slime|orc|dragonkin|construct|Crimson (?:Magic|Demon)[\w ]*)\b/i.exec(parts.slice(1).join(' | ')); if (rc) r.race = rc[1];
  const sk = /\bskills?:\s*([^|\n]+)/i.exec(all); if (sk) r.skills = sk[1].split(/\s*[,;·]\s*/).filter(Boolean).slice(0, 24);
  const [state = '', kit = ''] = String(condition || '').split(/\s*—\s*Equipment(?:\s*\/\s*Resources)?\s*:?\s*/i); r.state = state.trim(); r.gear = kit.split(/\s*[,;·]\s*/).map((x) => x.trim()).filter((x) => x && !/^(?:none|nothing|-)$/i.test(x)).slice(0, 30);
  r.tags = [...all.matchAll(/\[([^\]]{2,60})\]/g), ...String(condition).matchAll(/\[([^\]]{2,60})\]/g)].map((m) => m[1]); r.title = /called\s+["“]([^"”]{2,40})["”]/i.exec(standing)?.[1] || ''; return r;
}
export const eris = (s) => { const m = /(-?[\d.,]+)\s*(million|mio\.?|k)?\s*eris/i.exec(String(s || '')) || /^\s*(-?[\d.,]+)/.exec(String(s || '')); if (!m) return null; const n = Number(m[1].replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')); return Number.isFinite(n) ? Math.round(n * (/^m/i.test(m[2] || '') ? 1e6 : m[2] ? 1e3 : 1)) : null; };
export const slotAt = (day, all = SLOTS) => all.filter((s) => day >= s.d0 && day <= s.d1);
export const slotOf = (token) => SLOTS.find((s) => s.t === token);
const known = Object.entries(PEOPLE).map(([n, p]) => [n, [n, ...p.words].map(plain)]);
export const whoIs = (name) => { const q = plain(name); return (CAST[name] && name) || known.find(([, w]) => w.includes(q))?.[0] || Object.keys(CAST).find((n) => plain(n) === q) || ''; };

const COUNT = {
  toad: /\b(?:swallowed|eaten|gulped down)\b[^.\n]{0,60}\btoads?\b|\btoad\b[^.\n]{0,60}\b(?:swallows?|gulps?|closes over|has (?:him|her|you|them))\b/i, boom: /\bEXPLOSION\b[!”"]|["“]Explosion!|\bcasts? Explosion\b/, steal: /["“]?\bSteal!["”]?/, turn: /\bTurn Undead\b/, drink: /\b(?:beer|crimson beer|neroid|ale|wine)\b/i,
  dead: /\byou(?:['’]re| are| have)? (?:died|dead)\b/i, cabbage: /\bcabbages?\b/i, cheer: /\b(?:the (?:whole )?hall (?:cheers|roars|laughs|goes quiet))\b/i, cry: /\bAqua\b[^.\n]{0,50}\b(?:cries|crying|sobs|wails|bawls)\b/i, vow: /\b(?:I promise|we promise)\b/i, duel: /\b(?:duel|rock[- ]paper[- ]scissors)\b/i, bath: /\bbath ?house\b/i, cat: /\bChomusuke\b/, lie: /\bbell\b[^.\n]{0,30}\brings?\b/i, sign: /\b(?:membership|application) form\b/i,
};
const memo = new Map(); let last = null;
function page(text) {
  let r = memo.get(text); if (r) return r; const head = readHeader(text), body = String(text || '').split(/^\s*\*{3,}\s*$/m).pop();
  const spot = head && placeOf(head); r = { head, records: readRecords(text), bonds: (/^\W*\[BONDS\]\s*(.+)$/im.exec(text) || [])[1] || '', spot: spot?.name || '', hits: Object.keys(COUNT).filter((k) => COUNT[k].test(body)), side: /Side Arc:\s*\[?(KS-SIDE-\d\d)/.exec(text)?.[1] || '', names: null, body };
  if (memo.size > 4000) memo.clear(); memo.set(text, r); return r;
}
const namesIn = (r) => r.names ??= Object.entries(CAST).filter(([n]) => n.length > 3 && r.body.includes(n.split(' ')[0])).map(([n]) => n);

/** chat as in look(). Returns the player's book. */
export function book(chat, f) {
  const L = (chat || []).filter((m) => !m.hidden), key = L.map((m) => m.text.length).join(',') + (f?.head?.day ?? '') + (L.at(-1)?.text || '').slice(0, 80); if (last?.key === key) return last.b;
  const b = { met: new Map(), heardOf: new Set(), been: new Map(), records: [], bonds: new Map(), sides: new Set(), arcs: new Set(), n: {}, turns: 0, said: 0, days: 0, first: null, coins: null, most: 0, least: 0, me: null, letters: 0, letterFrom: new Set(), done: 0, taken: 0, late: 0, hours: new Set(), modes: '', side: '', text: '', purse: [] };
  let day = null;
  for (const m of L) {
    if (m.user) { b.said++; continue; } const r = page(m.text), h = r.head; b.turns++; b.text = r.body; for (const k of r.hits) b.n[k] = (b.n[k] || 0) + 1;
    for (const x of r.records) if (!b.records.some((y) => plain(y.title) === plain(x.title))) b.records.push({ ...x, day });
    if (r.bonds) for (const q of r.bonds.matchAll(BOND)) { const n = whoIs(q[1].trim()) || q[1].trim(); b.bonds.set(n, { v: +q[2], d: q[3] ? +q[3].replace(/\s/g, '') : 0, love: q[4] ? +q[4] : null }); }
    for (const n of namesIn(r)) b.heardOf.add(n); if (!h) continue;
    day = h.day; b.first ??= h.day; b.days = Math.max(b.days, h.day - b.first + 1); if (h.arc != null) b.arcs.add(h.arc); if (h.hour != null) b.hours.add(Math.floor(h.hour / 60)); b.side = r.side; if (r.side) b.sides.add(r.side);
    if (r.spot) { const x = b.been.get(r.spot); b.been.set(r.spot, { first: x?.first ?? h.day, last: h.day, n: (x?.n || 0) + 1 }); }
    for (const n of h.cast) { const w = whoIs(n) || n, x = b.met.get(w); b.met.set(w, { first: x?.first ?? h.day, last: h.day, at: r.spot || h.place, n: (x?.n || 0) + 1, name: n }); }
    const c = eris(h.coins); if (c != null) { b.coins = c; b.most = Math.max(b.most, c); b.least = Math.min(b.least, c); if (b.purse.at(-1)?.[1] !== c) b.purse.push([h.day, c]); } b.modes = h.modes || ''; if (/\blate\b/i.test(h.rent)) b.late++;
    b.me = readIdentity(h.identity, h.standing, h.condition);
  }
  for (const w of f?.windows || []) { if (w.kind === 'letter from') { b.letters++; b.letterFrom.add(whoIs(w.who) || w.who); } if (w.kind === 'done') b.done++; if (w.kind === 'to do') b.taken++; if (w.kind === 'discovered') b.found = (b.found || 0) + 1; if (w.kind === 'pay') b.paid = (b.paid || 0) + 1; }
  last = { key, b }; return b;
}
/** May this person's page be shown? Met or spoken of, or the story has got to where the books bring them in. */
export const mayKnow = (n, b, arc, open) => !!open || b.met.has(n) || b.heardOf.has(n) || (CAST[n]?.from_ ?? 1) <= (arc ?? 1) && !(CAST[n]?.from_ === 0 && arc > 0);
export const maySee = (n, b, arc, open) => !!open || b.been.has(n) || !SPOTS[n]?.from_ || SPOTS[n].from_ <= (arc || 1);

