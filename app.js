// The glue: when to look, what to tell the model, what to say once. Knows no app; that is what the hosts are for.
import { WORLD } from './data.js';
import { look, news, notes, print, slug } from './core.js';
import { DEEDSOFTHEWORLD } from './world-data.js';
import { makePanel } from './panel.js';
import { makePlayer, makeAir, pieceFor, airFor } from './music.js';
import { book } from './read.js';
import { deedsOf } from './deeds.js';
import { skyOf, skyLine } from './sky.js';
import { makeHerald, stripFor, portraitOf } from './beside.js';

export const ID = 'konosuba_companion';
/**
 * host: see host_st.js. Returns a function that takes everything down again.
 * What is kept: the player's switches (this browser, or host.shelf where a page has no storage), and which signals have been shown (this chat). Everything else is read from the messages each time.
 */
export function start(host) {
  const TWICE = Symbol.for(ID); try { globalThis[TWICE]?.(); } catch (e) { console.warn(ID, e); }               // a second start without a stop, or a second copy: the older one leaves first
  const shelf = host.shelf || { get: () => localStorage.getItem(ID), set: (s) => localStorage.setItem(ID, s) };
  let S = { notes: true, signals: true, music: true, volume: 0.35 }; try { S = { ...S, ...JSON.parse(shelf.get() || '{}') }; } catch { /* first run, or storage is blocked */ }
  let f = null, b = null, last = '', chat = null, unread = 0, before = null, left = false, ended = false, timer = 0, spot = '', arc = '', side = '';
  const sound = makePlayer(host, () => S), air = makeAir(() => S), herald = makeHerald(host, () => S), panel = makePanel(host, {
    settings: () => S, type: (t) => host.type(t), read: () => { unread = 0; }, music: sound,
    save(v) {
      S = { ...S, ...v }; try { shelf.set(JSON.stringify(S)); } catch { /* blocked */ } if ('notes' in v) { tell(); host.settings?.(S); } if ('volume' in v) sound.volume(); if ('airVolume' in v) air.volume(); if ('music' in v || 'air' in v) hearIt(); if ('faces' in v) strips();
    },
    async fix() { before = await host.fix?.(); look_(true); }, undo() { host.undo?.(before); before = null; look_(true); }, leave() { left = true; look_(true); },
  });
  const tell = () => { const n = notes(f, S.notes !== false); host.note('hint', n.hint, true); host.note('due', [n.due, S.notes !== false && f?.ours && f.head ? skyLine(f, b?.text) : ''].filter(Boolean).join('\n'), false); host.note('guard', n.guard, true); };
  const hearIt = () => { sound.play(pieceFor(f, b?.text)); air.set(airFor(f, skyOf(f, b?.text))); };
  const strips = () => host.faces?.(f?.ours && S.faces !== false ? (text) => stripFor(host, text, (k, n) => panel.goTo(k, n)) : null);

  /** One pass: read, tell, signal, draw. Cheap when nothing has changed, so it may be called as often as one likes. */
  function look_(force = false) {
    if (ended) return; const id = host.chatId(), L = host.chat(); f = look(L, host.card()); b = f.ours ? book(L, f) : null;
    tell();                                                                         // first: the prompt may be built the moment this returns
    if (f.ours) signal(id !== chat); chat = id; hearIt(); strips();
    const problems = f.ours && !left ? (host.check?.() || []) : [], now = `${id}|${print(f)}|${unread}|${b?.turns}|${b?.records.length}|${problems.map((p) => p.id)}|${!!before}`;
    if (now === last && !force) return; last = now; panel.draw(f, { problems, unread, undo: !!before, book: b });
  }
  /** Everything once. Opening an old chat makes no noise: then everything in it counts as seen. */
  function signal(opened) {
    const box = host.store.get(), seen = new Set(box.seen || []), H = f.head, out = []; for (const n of news(f)) out.push({ ...n, how: 'toast' });
    if (H) {
      const have = new Set(b.records.map((r) => slug(r.title)));
      for (const r of b.records) out.push({ key: `r|${slug(r.title)}`, how: 'record', title: r.title, text: r.what, over: `Axel Chronicle · ${r.date}`, img: portraitOf(DEEDSOFTHEWORLD.find((e) => slug(e.n) === slug(r.title)) || {}) });
      if (f.canon) for (const e of DEEDSOFTHEWORLD) if (e.d < H.day && e.d >= b.first && !have.has(slug(e.n))) out.push({ key: `r|${slug(e.n)}`, how: 'record', title: e.n, text: e.what, over: `Axel Chronicle · Day ${e.d}`, img: portraitOf(e) });
      for (const d of deedsOf(b)) if (d.got) out.push({ key: `d|${d.id}`, how: 'deed', title: d.name, text: d.text, over: 'A deed!', icon: d.icon });
      const here = f.place?.name || '', now = String(H.arc ?? ''); if (!opened && spot && here && here !== spot) herald.place(here, b.been.get(here)?.n > 1 ? H.clock || 'Back again' : 'For the first time'); if (!opened && arc && now && now !== arc) herald.arc(`KS-ARC-${now.padStart(2, '0')}`); if (!opened && b.side && b.side !== side) herald.arc(b.side); spot = here || spot; arc = now; side = b.side;
    }
    const fresh = out.filter((n) => !seen.has(n.key)); if (box.seen && !fresh.length) return;
    host.store.set({ ...box, seen: [...seen, ...fresh.map((n) => n.key)].slice(-1500) }); if (opened || !box.seen) return;
    unread += panel.isOpen() ? 0 : fresh.length; if (S.signals === false) return; const T = fresh.filter((n) => n.how === 'toast'), R = fresh.filter((n) => n.how !== 'toast'), more = T.length - 2;       // two at most: after a leap of a week there may be thirty
    T.slice(0, 2).forEach((n, i) => host.toast(n.title, i === 1 && more > 0 ? `${n.text} And ${more} more, under News.` : n.text));
    const rec = R.filter((n) => n.how === 'record'), deed = R.filter((n) => n.how === 'deed'); for (const n of [...rec.slice(-2), ...deed.slice(0, 2)]) herald.show({ kind: n.how, over: n.how === 'record' && rec.length > 2 ? `${n.over} · and ${rec.length - 2} more, under Story` : n.over, title: n.title, text: n.text, img: n.img, icon: n.icon || '📜' });
  }
  const stop = host.watch((when) => { clearTimeout(timer); if (when === 'now') look_(); else timer = setTimeout(look_, 80); });
  const gone = host.menu(`${WORLD.name} Companion`, () => { if (!f?.ours) { host.toast(`${WORLD.name} Companion`, `It wakes up in a chat with the ${WORLD.name} card.`); return; } panel.toggle(); });
  const end = () => { if (ended) return; ended = true; if (globalThis[TWICE] === end) delete globalThis[TWICE]; clearTimeout(timer); for (const k of ['hint', 'due', 'guard']) host.note(k, '', false); stop?.(); gone?.(); host.faces?.(null); herald.stop(); sound.stop(); air.stop(); panel.stop(); };
  globalThis[TWICE] = end; look_(); return end;
}
