// Reads the chat and says what is. No app, no web page, no clock and no dice of its own in here:
// the same messages always give the same answer. That is what makes swiping, editing and deleting safe.
// The same file runs in SillyTavern, in both halves of a Lumiverse extension, in Tavo and in the tests.
import { WORLD, PEOPLE, PLACES, CALENDAR, REGULARS } from './data.js';

// ------------------------------------------------------------------ small things
const strip = (s) => String(s ?? '').replace(/<\/?[a-z][^>\n]{0,300}>/gi, '').replace(/\*\*|__|`/g, '').trim();
export const plain = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").replace(/^\s*the\s+/, '').replace(/\s+/g, ' ').trim();
export const slug = (s) => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/** A number between 0 and 1 out of a text. Same text, same number: a swipe doesn't roll again. */
export function dice(seed) {
  let h = 2166136261; for (const c of String(seed)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296;
}
/** Of several records with a stretch of arcs, the one for now. If there is none, the last one before; never one from later on. */
export function atArc(rows, arc) {
  let best = null; for (const r of rows || []) { if (arc >= r.from && arc <= r.to) return r; if (r.to < arc && (!best || r.to > best.to)) best = r; } return best;
}

// ------------------------------------------------------------------ one reply → its header
const RULE = /^\s*(?:(?:\*\s*){3,}|-{3,}|_{3,})\s*$/, TITLE = /^[\s#*=>-]*WORLD STATE[\s#*=-]*$/i;
const LABELS = { phase: 'Campaign Phase', objective: 'Campaign Objective', chronology: 'Chronology', modes: 'Modes', identity: 'Identity', standing: 'Standing', condition: 'Condition', purse: 'Purse', cast: 'Cast', threads: 'Threads', event: 'Event' };
const LABEL = Object.fromEntries(Object.entries(LABELS).map(([k, v]) => [k, new RegExp(`^\\W*${v}\\s*(?:—[^:]{0,30})?:\\s*(.*)$`, 'i')]));
const DAY = /^\W*Day\s+(\d{1,5})\b(.*)$/i, SPOT = /^[^\w[(]*◆\s*(.+)$/, ARC = new RegExp(WORLD.arcToken);

/** Forgives a missing title, stars around words and lines that aren't there. Returns null if this isn't a header. */
export function readHeader(text) {
  const all = String(text ?? '').replace(/\r\n?/g, '\n').split('\n'), at = all.findIndex((l) => TITLE.test(l)), L = [];
  for (let i = at + 1; i < all.length && L.length < 40; i++) { if (RULE.test(all[i])) { if (L.length) break; continue; } const l = strip(all[i]); if (l) L.push(l); }
  const h = { titled: at >= 0, lines: [], day: null, date: '', hour: null, clock: '', part: '', path: [], place: '', road: '', arc: null, phase: '', branch: '', cast: [], coins: '', rent: '', pay: '' };
  for (const l of L) {
    let m; const before = h.lines.length;
    if (h.day == null && (m = DAY.exec(l))) {
      const [, date = '', time = ''] = m[2].split('|').map((s) => s.trim()), t = /(\d{1,2})[:.](\d{2})/.exec(time || date);
      h.day = Number(m[1]); h.date = date; h.clock = t ? `${t[1].padStart(2, '0')}:${t[2]}` : ''; h.hour = t ? Math.min(23, +t[1]) * 60 + Math.min(59, +t[2]) : null; h.part = time.replace(/^[\d:.\s]+/, ''); h.lines.push(l);
    } else if (!h.place && !h.road && (m = SPOT.exec(l))) {
      const r = /\[?In Transit:\s*([^\]]+)/i.exec(m[1]); if (r) h.road = r[1].trim(); else { h.path = m[1].split(/\s*(?:→|➔|›|->)\s*/).map((s) => s.replace(/^\[|\]$/g, '').trim()).filter(Boolean); h.place = h.path.at(-1) || ''; } h.lines.push(l);
    } else for (const [k, re] of Object.entries(LABEL)) if ((m = re.exec(l))) { h[k] = k === 'cast' ? people(m[1]) : m[1].trim(); h.lines.push(l); break; }
    if (!h.arc && (m = ARC.exec(l))) { h.arc = Number(m[1]); if (h.lines.length === before) h.lines.push(l); }
  }
  h.branch = /\bBranch:\s*([^|]+)/i.exec(h.phase)?.[1].trim() || '';
  const [coins = '', ...rest] = String(h.purse || '').split(/\s*·\s*/); h.coins = coins; for (const r of rest) { const m = /^(Rent|Pay):\s*(.+)$/i.exec(r); if (m) h[m[1].toLowerCase()] = m[2]; }
  // without its title line it only counts if the day stands there and at least a place or an arc
  return h.day != null && (h.titled || h.arc) && (h.place || h.road || h.arc) ? h : null;
}
const people = (s) => strip(s).replace(/\([^)]*\)/g, '').split(/\s*[,;·|]\s*|\s+and\s+/).map((n) => n.trim()).filter((n) => n && !/^(?:nobody|no one|none|n\/a|-|—|alone)\.?$/i.test(n));

// ------------------------------------------------------------------ lines in square brackets: what reaches the player from afar
const WINDOW = /^[ \t>*_]*\[(Letter from|Notice|News|Discovered|Pay|Rent|To do|Done)\b[ \t]*,?[ \t]*([^:\]\n]{0,80}?)[ \t]*:[ \t]*([^\]\n]{1,600})\][ \t*_]*$/gim;
export function readWindows(text) {
  const out = []; for (const m of String(text ?? '').matchAll(WINDOW)) out.push({ kind: m[1].toLowerCase(), who: strip(m[2]), text: strip(m[3]), parts: strip(m[3]).split(/\s*\|\s*/) }); return out;
}

// ------------------------------------------------------------------ the whole chat
const memo = new Map();
/** Reading a long chat costs time once. The key is the text itself, so an edited message is simply another one. */
function read(text) {
  let r = memo.get(text); if (r) return r; r = { head: readHeader(text), windows: readWindows(text) };
  if (memo.size > 4000) memo.clear(); memo.set(text, r); return r;
}
const unwritten = (m) => !m.user && /^[\s.…]*$/.test(m.text);
/**
 * chat: [{ user, hidden, text }], oldest first. Returns everything the panel shows and the model is told.
 * Nothing in here is remembered from last time: delete three messages and the answer is the one from three messages ago.
 */
export function look(chat, cardName = '') {
  const L = (chat || []).filter((m) => !m.hidden); while (L.length && unwritten(L.at(-1))) L.pop();      // a reply that is only just being written doesn't count yet
  const f = { ours: false, head: null, was: null, first: null, lost: false, turn: 0, windows: [], todo: [], homes: new Set() };
  let lastReply = null;
  for (const m of L) {
    if (m.user) { f.turn++; continue; }
    const r = read(m.text), h = r.head; lastReply = r;
    if (h) { f.first ??= h; f.was = f.head; f.head = h; }
    for (const w of r.windows) {
      f.windows.push({ ...w, day: f.head?.day ?? null });
      if (w.kind === 'to do') f.todo.push({ what: w.parts[0], who: w.parts[1] || w.who, when: w.parts[2] || '', day: f.head?.day ?? null });
      if (w.kind === 'done') { const d = plain(w.parts[0]); f.todo = f.todo.filter((t) => { const q = plain(t.what); return !(q === d || q.startsWith(d) || d.startsWith(q)); }); }
      if (w.kind === 'discovered') for (const n of Object.keys(PEOPLE)) if (plain(w.text).includes(plain(n)) && /\b(?:lives?|sleeps?|room|home|house|bed)\b/i.test(w.text)) f.homes.add(n);
    }
  }
  f.ours = !!f.head?.arc || WORLD.cardWords.some((w) => plain(cardName).includes(w));
  if (!f.head) return f;
  f.lost = !!lastReply && !lastReply.head;
  const h = f.head; f.arc = WORLD.arcs.find((a) => a.n === h.arc) || null; f.place = placeOf(h); f.now = h.day * 1440 + (h.hour ?? 720);
  f.canon = !h.branch || /^(?:canon|baseline|none)\b/i.test(h.branch);                                // the player has changed the course: from then on the calendar is only a plan
  f.people = h.cast.map((n) => personAt(n, h.arc, f.homes)); f.regulars = regularsAt(f); f.heard = f.canon ? heard(f) : []; f.due = f.canon ? due(f) : [];
  return f;
}
export function placeOf(h) {
  if (!h || h.road) return null; let best = null, n = 0;
  for (const s of [...h.path].reverse()) { for (const p of PLACES) for (const q of [p.sign, ...(p.also || [])]) if (plain(s).includes(plain(q)) && q.length > n) { best = p; n = q.length; } if (best) return best; } return null;
}
/** What somebody looking at them would see now. Where they sleep only once the story has said it. */
export function personAt(name, arc, homes = new Set()) {
  const key = Object.keys(PEOPLE).find((n) => plain(n) === plain(name)) || Object.keys(PEOPLE).find((n) => PEOPLE[n].words.some((w) => plain(w) === plain(name)));
  if (!key) return { name, known: false };
  const p = PEOPLE[key], a = arc || 1; return { name: key, known: true, wears: atArc(p.looks, a)?.wears || '', carries: atArc(p.hand, a)?.carries || '', sleeps: homes.has(key) ? atArc(p.homes, a)?.where || '' : '', picture: pictureOf(p, a) };
}
/** The newest picture up to this arc. Never a later one: a face can give away an ending as well as a sentence can. */
export const pictureOf = (p, arc) => atArc((p.pictures || []).map((x) => ({ from: x.arc, to: x.arc, file: x.file })), arc)?.file || '';
/** Who usually sits here at this hour. "Most days" is rolled once for the day and the person, so nobody flickers in and out. */
export function regularsAt(f) {
  if (!f.place || f.head.hour == null) return []; const hour = Math.floor(f.head.hour / 60), here = new Set(f.head.cast.map(plain));
  return REGULARS.filter((r) => r.place === f.place.name && f.head.arc >= r.from && f.head.arc <= r.to && ((hour >= r.open && hour < r.close) || hour + 24 < r.close) && !here.has(plain(r.who))
    && (r.days ? r.days.includes(f.head.day) : r.always || dice(`${f.head.day}|${r.who}`) < 0.7));
}

// ------------------------------------------------------------------ the calendar
/** When the talk of the town has it: at once if everybody saw it, in the evening if only a quarter did. Private and secret things never. */
const known = (e) => (e.reach === 'W' ? e.at + 60 : e.reach === 'R' ? Math.max(e.at + 60, Math.floor(e.at / 1440) * 1440 + 18 * 60) : Infinity);
export const heard = (f) => CALENDAR.filter((e) => known(e) <= f.now).map((e) => ({ ...e, old: known(e) < (f.first.day - 1) * 1440 })).reverse();
/** What the clock has passed since the reply before, and what comes in the next three quarters of an hour. No list of "told" is kept: it follows from the last two headers. */
export function due(f) {
  const since = f.was ? f.was.day * 1440 + (f.was.hour ?? 720) + 45 : f.now - 60; return CALENDAR.filter((e) => e.at > since && e.at <= f.now + 45).slice(-3);
}

// ------------------------------------------------------------------ what the model is told: short lines, only when there is something to say
const hhmm = (at) => `${String(Math.floor((at % 1440) / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}`;
/**
 * hint  is read by the lorebook too: exact codes, no free text, or half the town would wake up.
 * due   is free text and hidden from the lorebook.
 * guard is the last header, for a reply that forgot its own. The lorebook must read it: its keys live on those lines.
 */
export function notes(f, on = true) {
  const n = { hint: '', due: '', guard: '' }; if (!on || !f?.ours || !f.head) return n;
  if (f.lost) n.guard = `[The last reply left out its WORLD STATE header. This was the last one. Print it again before the scene, brought up to date.]\n${f.head.lines.join('\n')}`;
  if (f.due.length) {
    n.hint = `[${WORLD.dueToken}: ${WORLD.arcs.find((a) => a.n === f.head.arc)?.id || ''}]`;
    n.due = `[Due by the calendar about now, for the narrator, not to be quoted: ${f.due.map((e) => `Day ${Math.floor(e.at / 1440)}, ${hhmm(e.at)}: ${e.what}${e.reach === 'S' ? ' (secret)' : e.reach === 'F' ? ' (only those concerned know)' : ''}`).join(' · ')}]`;
  }
  return n;
}
/** What the screen depends on. If this text is the same as last time there is nothing to draw. */
export const print = (f) => JSON.stringify([f.ours, f.lost, f.canon, f.head?.lines, f.people, f.regulars?.map((r) => r.who), f.heard?.length, f.todo, f.windows.length, f.windows.at(-1)?.text]);
/** One line for the corner of the screen per thing that has just arrived. The key makes sure it comes once. */
export function news(f) {
  const out = []; if (!f.head) return out; const say = { 'letter from': (w) => [`Letter from ${w.who}`, w.text], notice: (w) => [`Notice, ${w.who}`, w.text], news: (w) => ['News', w.text], discovered: (w) => ['Discovered', w.parts[0]], pay: (w) => ['Paid', w.text] };
  f.windows.forEach((w, i) => { if (say[w.kind]) out.push({ key: `w${i}|${slug(w.text).slice(0, 40)}`, title: say[w.kind](w)[0], text: say[w.kind](w)[1] }); });
  for (const e of [...(f.heard || [])].reverse()) if (!e.old) out.push({ key: `c${e.arc}|${e.at}`, title: `${e.who} says`, text: e.say });
  return out;
}
