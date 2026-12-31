// The soundtrack: which piece belongs to this scene, a player that fades one into the next and loops where the music allows it, a radio, and the sounds of the place.
import { HAS_MUSIC, TITLES } from './music-list.js';
import { SPOTS } from './world-data.js';

const PLACE = { // by day, by night
  'Adventurers Guild': 'tavern tavern', 'Main Square': 'town_fair town_night', "Kazuma's Mansion": 'home home', "Wiz's Magical Item Shop": 'cafe town_night', 'Eris Church': 'temple temple', Orphanage: 'temple town_night', 'Axis Branch Church': 'vatican vatican', 'Axis Headquarters': 'vatican vatican', Arcanletia: 'canal canal', 'Lakeside Promenade': 'canal canal', 'Public Bathhouse': 'canal canal', Cemetery: 'graveyard graveyard', 'Unlit Chapel': 'graveyard graveyard', 'Dustiness House': 'gilded castle_night', "Lord's Manor": 'gilded castle_night', 'Noble Quarter': 'gilded town_night', 'Royal Castle': 'castle_court castle_night', Capital: 'town_fair town_night', Kingsbridge: 'town_fair town_night', 'Royal Library': 'library library', "Knights' Barracks": 'castle_war castle_war', 'Police Station': 'prison prison',
  'the Plains': 'forest forest_deep', Lake: 'forest forest_deep', 'Parade Meadow': 'forest forest_deep', 'Training Ground': 'forest night', 'Ruined Castle': 'ruins ruins', "Khiel's Dungeon": 'dungeon dungeon', "World's Deepest Dungeon": 'dungeon dungeon', 'Monster Nursery': 'cave cave', 'Cellar of Kings': 'cave cave', Waterworks: 'cave cave', Stables: 'night night', 'Coach Station': 'road night', 'Halfway Inn': 'road night', 'Main Gate': 'town_day town_night', 'Greymoor Farm': 'farm night', "Emperor's Field": 'farm night', 'Crimson Magic Village': 'village village', 'Clan Sights': 'village village', 'Crimson Academy': 'mage_tower mage_tower', "Hyoizaburou's Workshop": 'machine_works machine_works', 'Bar Succubus Lingerie': 'cafe tavern', 'Café with No Sign': 'cafe cafe', 'Little Theatre': 'castle_ball castle_ball',
  'Casino District': 'undercity undercity', 'Mint Street': 'undercity undercity', 'Elroad Palace': 'castle_court castle_night', Crabwater: 'harbour sea', Saltmere: 'harbour sea', 'Ferry of the March': 'swamp swamp', 'Eyrie of Brydle': 'mountains mountains', Fortress: 'war_camp war_camp', Lastlight: 'war_camp war_camp', "Demon King's Castle": 'castle_demon castle_demon', "Count's Castle": 'castle_ruin castle_ruin', 'White Room': 'void void', 'Archive of Unanswered Prayers': 'library library', "Heaven's Lower Court": 'heaven heaven', 'Satou House': 'home seoul_night', 'Station Street': 'seoul_day seoul_night', 'Hinode Crossing': 'seoul_day seoul_night', 'Hinode University': 'school seoul_night', 'Hinode Hospital': 'hospital hospital', 'Riverside Path': 'tender seoul_night', 'Hinode Shrine': 'tender tender',
};
const FIGHT = /\b(?:attacks?|charges?|lunges?|swings? (?:at|for)|parr(?:y|ies)|sword (?:out|drawn|clangs)|battle|ambush|roars? and|arrow (?:flies|hits)|shield (?:up|cracks)|monsters? (?:rush|pour|come))\b/gi;
/** Someone who brings their own music, if there is a fight and they are named in it. */
const BOSS = [['weapons', /\bBeldia\b/], ['frost', /\b(?:General Winter|Winter General|Winter Shogun)\b/], ['winter41', /\bthe Destroyer\b|\bMobile Fortress\b/i], ['abyss_kept', /\bHans\b/], ['elfin', /\bSylvia\b/], ['cray', /\bWolbach\b/], ['judge', /\bMaxwell\b/], ['yatan_cult', /\bSerena\b/], ['wen', /\bhydra\b/i], ['emperor', /\bDemon King\b(?!['’]s)|\bKyoichi\b/], ['understudy', /\bVanir\b/], ['battle_undead', /\b(?:zombies?|skeletons?|undead|liches|dullahan)\b/i], ['mayor_rats', /\btoads?\b/i], ['orchard', /\b(?:cabbages?|vegetables?|onions|tomatoes)\b/i], ['battle_demon', /\b(?:demons?|imps?|gargoyles?)\b/i], ['battle_beast', /\b(?:bear|bane|griffin|manticore|dragon|lizards?|wol(?:f|ves)|troll)\b/i]];
const MOOD = [['boss_one', /["“]?\bEXPLOSION\b/], ['victory', /\bLevel up\b|\bthe hall (?:roars|cheers)\b|\bwe(?:['’]ve)? won\b/i], ['feast', /\b(?:toasts?|clink\w*|cheers!|raises? (?:her|his|their|a) (?:mug|glass|tankard))\b/i], ['sorrow', /\b(?:sobs?|weeps?|grave|funeral|tears run|is dead|has died|doesn['’]t wake)\b/i], ['tender', /\b(?:leans? (?:her|his) head|quietly, so that nobody|doesn['’]t let go|holds? (?:your|his|her) hand)\b/i]];
/** What this scene sounds like. text: the last reply without its header. */
export function pieceFor(f, text = '') {
  if (!f?.ours || !f.head) return ''; const hour = f.head.hour == null ? 12 : f.head.hour / 60, night = hour >= 21 || hour < 6, spot = f.place?.name || '', war = (String(text).match(FIGHT) || []).length;
  if (war >= 2) { for (const [id, re] of BOSS) if (re.test(text)) return id; return night ? 'battle_night' : SPOTS[spot]?.map === 'town' ? 'battle_town' : 'battle_field'; }
  for (const [id, re] of MOOD) if (re.test(text)) return id;
  if (f.head.road) return 'road'; const snow = f.head.day % 365 > 60 && f.head.day % 365 < 150 && /Plains|Lake|Gate|Meadow/.test(spot); if (snow) return 'snow';
  const r = PLACE[spot]?.split(' '); return r ? r[night ? 1 : 0] : night ? 'town_night' : 'town_day';
}

/** host.url gives the address of a file; want() the switches: { music, volume, air, airVolume }. */
export function makePlayer(host, want) {
  let now = null, id = '', waits = false, pin = '', radio = false, still = false, asked = ''; const broken = new Set(), ids = Object.keys(TITLES), level = () => Math.max(0, Math.min(1, Number(want().volume ?? 0.35)));
  function fade(a, to, ms, then) { clearInterval(a.timer); const from = a.volume, t0 = Date.now(); a.timer = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); a.volume = from + (to - from) * k; if (k === 1) { clearInterval(a.timer); then?.(); } }, 50); }
  const begin = (a) => a.play().then(() => { waits = false; if (a === now) fade(a, level(), 1500); }, (e) => { waits = a === now && e?.name === 'NotAllowedError'; if (a === now && e?.name === 'NotSupportedError') { broken.add(id); now = null; id = ''; } });
  const tap = () => { if (waits && now) begin(now); }, silence = (a) => { if (a) fade(a, 0, 1500, () => { a.pause(); a.removeAttribute?.('src'); }); };   // a page may only make a sound after the first tap or key
  for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, tap, true);
  function put(next) {
    const n = !HAS_MUSIC || !globalThis.Audio || still || want().music === false || !TITLES[next] || broken.has(next) ? '' : next; if (n === id) return; silence(now); id = n; now = null; if (!n) return;
    const a = new Audio(host.url(`music/${n}.mp3`)), [, , from, to] = TITLES[n]; a.volume = 0; now = a;
    a.addEventListener?.('timeupdate', () => { if (a !== now || a.currentTime < to) return; if (radio && ++a.rounds > 1) step(); else a.currentTime = from + (a.currentTime - to); }); a.rounds = 0; a.addEventListener?.('ended', () => { if (a !== now) return; if (radio) step(); else { a.currentTime = from; begin(a); } }); begin(a);
  }
  function step() { const i = ids.indexOf(id), n = radio ? ids[Math.floor(Math.random() * ids.length)] : ids[(i + 1) % ids.length]; if (!radio) pin = n; put(n === id ? ids[(i + 1) % ids.length] : n); }
  return {
    /** What the scene asks for. A piece chosen by hand and the radio go first. The same piece plays on. */
    play(next) { asked = next || ''; put(!asked ? '' : pin || (radio && id) || asked); },
    volume() { if (now && !waits) fade(now, level(), 200); }, playing: () => (now && !waits ? id : ''), now: () => id, has: (n) => HAS_MUSIC && !broken.has(n), paused: () => still, pinned: () => pin, radio: () => radio,
    toggle() { still = !still; put(still ? '' : pin || asked); }, next() { still = false; step(); }, pin(n) { pin = n; radio = false; still = false; put(n || asked); }, setRadio(v) { radio = v; pin = ''; still = false; if (v) step(); else put(asked); },
    stop() { for (const e of ['pointerdown', 'keydown']) document.removeEventListener(e, tap, true); if (now) { clearInterval(now.timer); now.pause(); } now = null; id = ''; },
  };
}

// ------------------------------------------------------------------ sounds of the place: made out of noise and a few tones, no files
const AIR = { rain: [['band', 1400, 0.5, 0.5], ['low', 400, 0.7, 0.35]], storm: [['band', 1100, 0.4, 0.7], ['low', 200, 0.7, 0.8]], wind: [['low', 420, 1.6, 0.5, 0.13]], hall: [['band', 420, 0.8, 0.55, 0.4], ['band', 900, 1.2, 0.2, 0.7]], sea: [['low', 500, 0.6, 0.7, 0.09]], night: [['band', 4300, 14, 0.1, 7]], fire: [['band', 700, 0.6, 0.16, 2.6]], cave: [['low', 170, 1, 0.5, 0.05]] };
/** Which sounds belong here. Under a roof the weather stays outside and is only heard. */
export function airFor(f, sky) {
  if (!f?.ours || !f.head) return []; const spot = f.place?.name || '', hour = f.head.hour == null ? 12 : f.head.hour / 60, L = []; if (/White Room|Heaven|Archive/.test(spot)) return [];
  const inside = /Guild|Shop|Church|House|Mansion|Castle|Palace|Library|Café|Theatre|Bar |Station$|Orphanage|Practice|Room|Inn|Hospital|Workshop|Academy|Gazette/.test(spot), deep = /Dungeon|Cellar|Waterworks|Nursery/.test(spot);
  if (deep) return ['cave']; if (/Guild|Casino|Bar |Inn$|Café/.test(spot)) L.push('hall'); if (/Mansion|Inn$|Castle/.test(spot)) L.push('fire'); if (/Crabwater|Saltmere|Ferry|Promenade/.test(spot)) L.push('sea');
  if (sky?.k === 'rain') L.push('rain'); else if (sky?.k === 'storm') L.push('storm'); else if (!inside && (sky?.k === 'wind' || sky?.k === 'snow')) L.push('wind'); if (!inside && !L.length) L.push(hour >= 21 || hour < 5 ? 'night' : 'birds'); return L;
}
export function makeAir(want) {
  let C = null, master = null, noise = null, timer = 0; const on = new Map(), AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  function wake() { if (C || !AC) return !!C; C = new AC(); master = C.createGain(); master.gain.value = 0; master.connect(C.destination); noise = C.createBuffer(1, C.sampleRate * 4, C.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = 0.96 * b + 0.04 * (Math.random() * 2 - 1); d[i] = b * 4 + (Math.random() * 2 - 1) * 0.35; } return true; }
  function layer(kind) {
    const out = C.createGain(), stops = []; out.gain.value = 0; out.connect(master); out.gain.linearRampToValueAtTime(1, C.currentTime + 2);
    for (const [type, freq, q, vol, wave] of AIR[kind] || []) { const s = C.createBufferSource(), w = C.createBiquadFilter(), v = C.createGain(); s.buffer = noise; s.loop = true; w.type = type === 'low' ? 'lowpass' : 'bandpass'; w.frequency.value = freq; w.Q.value = q; v.gain.value = vol; s.connect(w); w.connect(v); v.connect(out); if (wave) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = wave; g.gain.value = vol * 0.6; o.connect(g); g.connect(v.gain); o.start(); stops.push(o); } s.start(0, Math.random() * 3); stops.push(s); }
    return () => { out.gain.cancelScheduledValues(C.currentTime); out.gain.setTargetAtTime(0, C.currentTime, 0.6); setTimeout(() => { for (const s of stops) try { s.stop(); } catch { /* over already */ } out.disconnect(); }, 2600); };
  }
  function chirp() { if (!C || !on.has('birds')) return; const t = C.currentTime + 0.05, base = 2300 + Math.random() * 1600; for (let i = 0, n = 2 + Math.floor(Math.random() * 4); i < n; i++) { const o = C.createOscillator(), g = C.createGain(), a = t + i * 0.13; o.frequency.setValueAtTime(base, a); o.frequency.exponentialRampToValueAtTime(base * (1.15 + Math.random() * 0.3), a + 0.07); g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(0.09, a + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, a + 0.1); o.connect(g); g.connect(master); o.start(a); o.stop(a + 0.12); } }
  const awake = () => { if (C?.state === 'suspended') C.resume(); }; for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, awake, true);
  return {
    set(L) { const list = want().air ? L : []; if (!list.length && !C) return; if (!wake()) return; for (const [k, off] of on) if (!list.includes(k)) { off(); on.delete(k); } for (const k of list) if (!on.has(k)) on.set(k, k === 'birds' ? () => {} : layer(k)); clearInterval(timer); if (on.has('birds')) timer = setInterval(chirp, 3700); this.volume(); },
    volume() { if (C) master.gain.setTargetAtTime(want().air ? Math.max(0, Math.min(1, Number(want().airVolume ?? 0.3))) * 0.6 : 0, C.currentTime, 0.3); }, playing: () => [...on.keys()],
    stop() { clearInterval(timer); for (const e of ['pointerdown', 'keydown']) document.removeEventListener(e, awake, true); for (const off of on.values()) off(); on.clear(); const c = C; C = null; setTimeout(() => c?.close?.(), 3000); },
  };
}
