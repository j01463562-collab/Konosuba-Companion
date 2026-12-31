// Entry for Lumiverse, the half on the server. tools/build.mjs makes dist/backend.js of it.
// It has no page. It reads the chat with the same core.js, puts the short lines into the prompt, and keeps the little that belongs to a chat.
import { look, notes } from './core.js';
import { skyLine } from './sky.js';

const file = (chat) => `chats/${String(chat).replace(/[^A-Za-z0-9_-]/g, '_')}.json`, said = (m) => ({ user: m.is_user ?? m.role === 'user', hidden: !!m.hidden, text: String(m.content ?? '') });
const quiet = new Map();                                                              // players who have switched the lines off
async function wants(user) { if (!quiet.has(user)) quiet.set(user, (await spindle.userStorage.getJson('settings.json', { fallback: {}, userId: user }).catch(() => ({})))?.notes === false); return !quiet.get(user); }

const told = (f, L) => ({ ...notes(f), sky: f.ours && f.head ? skyLine(f, String([...L].reverse().find((m) => !(m.is_user ?? m.role === 'user'))?.content ?? '').split(/^\s*\*{3,}\s*$/m).pop()) : '' });

spindle.onFrontendMessage(async (m, user, session) => {
  if (!m?.nr) return; const back = (a) => spindle.sendToFrontend({ nr: m.nr, ...a }, user, session ? { frontendSessionId: session } : undefined);
  try {
    if (m.t === 'chat') back({ data: await spindle.chat.getMessages(m.chat, { light: true }) });
    else if (m.t === 'get') back({ data: await spindle.userStorage.getJson(file(m.chat), { fallback: {}, userId: user }) });
    else if (m.t === 'set') { await spindle.userStorage.setJson(file(m.chat), m.data, { userId: user }); back({ data: true }); }
    else if (m.t === 'settings') { quiet.set(user, m.notes === false); await spindle.userStorage.setJson('settings.json', { notes: m.notes !== false }, { userId: user }); back({ data: true }); }
    else back({ error: `unknown question ${m.t}` });
  } catch (e) { back({ error: String(e?.message || e) }); }
});

// ------------------------------------------------------------------ first the lorebook: it doesn't read what an extension adds, so it is told which pages those lines call for
const RX = /^\/([\s\S]+)\/([a-z]*)$/, ready = new Map();
/** One key of a lorebook entry against a text, by Lumiverse's rules. */
export function hits(key, text, e) {
  const k = String(key || '').trim(), m = RX.exec(k), i = e.case_sensitive ? '' : 'i'; if (!k) return false;
  try {
    if (m) return new RegExp(m[1], m[2].replace(/[gy]/g, '')).test(text); if (e.use_regex) return new RegExp(k, i).test(text);
    const q = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return new RegExp(e.match_whole_words ? `(?<!\\w)${q}(?!\\w)` : q, i).test(text);
  } catch { return false; }
}
/** Which entries the lines wake. The first key must stand in the lines themselves; the second keys may also stand in the messages the entry reads. */
export function wakes(entries, text, messages, depth) {
  const out = [], groups = new Set(), tail = (n) => (n > 0 ? messages.slice(-n) : []).map((m) => m.content);
  for (const e of entries) {
    if (e.disabled || e.constant || e.delay_until_recursion || !(e.key || []).some((k) => hits(k, text, e))) continue;
    const second = (e.keysecondary || []).filter(Boolean);
    if (e.selective && second.length) { const T = [text, ...tail(e.scan_depth ?? depth)], H = second.map((k) => T.some((x) => hits(k, x, e))), any = H.some(Boolean), all = H.every(Boolean); if (![all, !any, any, !all][e.selective_logic ?? 2]) continue; }
    if (e.group_name) { if (groups.has(e.group_name)) continue; groups.add(e.group_name); } out.push(e.id);
  }
  return out;
}
spindle.registerWorldInfoInterceptor(async (c) => {
  if (c.purpose === 'query') return; const n = (await wants(c.userId)) ? told(look(c.messages.map(said)), c.messages) : {}; ready.set(c.chatId, n); if (ready.size > 200) ready.delete(ready.keys().next().value);
  const text = [n.guard, n.hint].filter(Boolean).join('\n'); if (!text) return; const forced = wakes(c.entries, text, c.messages, c.activationSettings?.globalScanDepth ?? c.messages.length); return forced.length ? { forced } : undefined;
}, 90);

// ------------------------------------------------------------------ then the lines themselves: in the chat, one message up, as system
spindle.registerInterceptor(async (messages, c) => {
  if (!c?.chatId || c.generationType === 'quiet' || !(await wants(c.userId))) return messages;
  const L = messages.map((m, i) => ({ m, i })).filter((x) => x.m.__isChatHistory && typeof x.m.content === 'string'); if (!L.length) return messages;
  // the step above has read the chat as it is stored; what arrives here has already been shortened by the display rules
  const n = ready.get(c.chatId) || told(look(L.map((x) => ({ user: x.m.role === 'user', hidden: false, text: x.m.content }))), L.map((x) => x.m)), text = [n.guard, n.hint, n.due, n.sky].filter(Boolean).join('\n'); ready.delete(c.chatId); if (!text) return messages;
  const at = L.at(-1).i, out = [...messages]; out.splice(at, 0, { role: 'system', content: text }); return { messages: out, breakdown: [{ messageIndex: at, name: 'KonoSuba Companion' }] };
}, 90);
