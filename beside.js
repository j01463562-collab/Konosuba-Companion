// What stands outside the panel: small faces above a reply, and the cards that come up when something begins, is done, or is written down.
import { SPOTS, CAST } from './world-data.js';
import { look, dice } from './core.js';
import { whoIs, slotOf } from './read.js';
import { skyOf } from './sky.js';
import { h, faceOf } from './panel.js';

/** The strip above one reply: who's there, where, when, what the sky does. Null if the reply has no header. */
export function stripFor(host, text, go) {
  const f = look([{ user: false, text }]), H = f.head; if (!H) return null; faceOf.arc = H.arc ?? 1; const L = [...new Set(H.cast.map((n) => whoIs(n) || n))], show = L.slice(0, 7), sky = skyOf(f, String(text).split(/^\s*\*{3,}\s*$/m).pop()), spot = f.place?.name || H.place || (H.road ? 'on the road' : '');
  return h('div', { cls: 'bc-strip' }, h('span', { cls: 'bc-stripfaces' }, show.map((n) => h('button', { type: 'button', title: n, 'aria-label': `About ${n}`, onclick: () => go('who', n) }, faceOf(host, n, 'bc-face tiny'))), L.length > 7 && h('span', { cls: 'bc-plus', text: `+${L.length - 7}` })), h('button', { type: 'button', cls: 'bc-where', onclick: () => go('map') }, h('b', { text: spot }), h('small', { text: [`Day ${H.day}`, H.clock, sky && sky.icon].filter(Boolean).join(' · ') })));
}
/** One card at a time, the next one when the last has gone. kind: place, arc, deed, record. */
export function makeHerald(host, want) {
  const line = []; let up = null, timer = 0;
  function next() {
    if (up || !line.length) return; const c = line.shift(), gone = () => { clearTimeout(timer); up?.remove(); up = null; timer = setTimeout(next, 250); };
    up = h('div', { cls: `bc-herald ${c.kind}`, role: 'status', onclick: gone }, c.img ? h('img', { src: host.url(`images/${c.img}.webp`), alt: '' }) : h('i', { 'aria-hidden': 'true', text: c.icon || '✦' }), h('div', null, h('small', { text: c.over }), h('b', { text: c.title }), c.text && h('p', { text: c.text }))); host.root.append(up); timer = setTimeout(gone, c.kind === 'record' ? 9000 : 5200);
  }
  return {
    show(c) { if (want().cards === false || line.length > 3) return; line.push(c); next(); },
    place(name, over) { const s = SPOTS[name]; if (s) this.show({ kind: 'place', img: s.img && `places/${s.img}`, over, title: name, text: '' }); },
    arc(token) { const s = slotOf(token); if (s) this.show({ kind: 'arc', img: `arcs/${s.img}`, over: s.main ? (s.arc > 17 ? 'After the books' : `Volume ${s.arc}`) : 'A side story', title: s.name, text: '' }); },
    stop() { line.length = 0; clearTimeout(timer); up?.remove(); up = null; },
  };
}
export const portraitOf = (e) => { const w = (e.who || []).map((n) => whoIs(n) || n).find((n) => CAST[n]?.pic); return w ? `faces/${CAST[w].pic}` : ''; };
export const lot = (s, n) => Math.floor(dice(s) * n);
