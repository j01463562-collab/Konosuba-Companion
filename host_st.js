// SillyTavern behind a small door. Everything the companion wants from the app goes through here, and nowhere else.
// Checked against SillyTavern 1.20.1. What it uses is in the public getContext(), apart from the sliders in check().
const ctx = () => globalThis.SillyTavern?.getContext?.();                             // ask anew each time: chat and chatMetadata are replaced when another chat is opened
const el = (s) => document.querySelector(s), num = (v) => (Number.isFinite(Number(v)) && v !== '' && v != null ? Number(v) : null);

/** Moves a slider of SillyTavern the way a hand would, so that it hears it and saves it. */
function put(sel, v) {
  for (const s of [sel, `${sel}_counter`]) { const e = el(s); if (!e) continue; if (e.type === 'checkbox') e.checked = !!v; else e.value = String(v); const $ = globalThis.jQuery; if ($) $(e).trigger('input'); else e.dispatchEvent(new Event('input', { bubbles: true })); }
}
/** need: { book, context, reply } in tokens. here: address of the extension's folder. */
export function stHost({ id, need, here }) {
  const off = [], on = (type, fn) => { const c = ctx(); if (!type || !c) return; c.eventSource.on(type, fn); off.push(() => c.eventSource.removeListener(type, fn)); };
  const host = {
    name: 'SillyTavern', root: document.body, url: (p) => new URL(p, here).href,
    /** The messages as they stand, oldest first. */
    chat: () => (ctx()?.chat || []).map((m) => ({ user: !!m.is_user, hidden: !!m.is_system, text: String(m.mes ?? '') })),
    chatId: () => String(ctx()?.getCurrentChatId?.() ?? ''),
    card: () => { const c = ctx(); return c?.characters?.[c.characterId]?.name || ''; },
    /** Tells when to look. "now" must be answered before the function returns: the prompt is built right after it. */
    watch(fn) {
      const E = ctx()?.eventTypes || ctx()?.event_types || {};
      for (const t of [E.MESSAGE_SENT, E.GENERATION_AFTER_COMMANDS, E.CHAT_CHANGED]) on(t, () => fn('now'));
      for (const t of [E.CHARACTER_MESSAGE_RENDERED, E.USER_MESSAGE_RENDERED, E.MESSAGE_EDITED, E.MESSAGE_UPDATED, E.MESSAGE_SWIPED, E.MESSAGE_DELETED, E.GENERATION_ENDED]) on(t, () => fn('soon'));
      return () => { for (const f of off.splice(0)) f(); };
    },
    /** A line for the model: in the chat, one message up, as system. scan: may the lorebook read it? An empty text takes the line out again. */
    note(key, text, scan) { ctx()?.setExtensionPrompt?.(`${id}_${key}`, text || '', 1, 1, !!scan, 0); },
    /** A little that belongs to this chat. It lies in the chat's own file and goes with it. */
    store: { get: () => ({ ...(ctx()?.chatMetadata?.[id] || {}) }), set(v) { const c = ctx(); if (!c?.chatMetadata) return; c.chatMetadata[id] = v; (c.saveMetadataDebounced || c.saveMetadata)?.call(c); } },
    toast(title, text) { globalThis.toastr?.info(text, title, { escapeHtml: true, timeOut: 6000 }); },
    menu(label, fn) {
      const c = ctx(); if (c?.actions?.register) { const a = c.actions.register(`${id}:open`, { place: 'wand', label, icon: 'fa-bell', run: fn }); return () => a.unregister(); }
      const m = el('#extensionsMenu'); if (!m) return null;                           // before 1.20
      const i = document.createElement('div'); i.className = 'list-group-item flex-container flexGap5 interactable'; i.tabIndex = 0; i.textContent = label; i.addEventListener('click', fn); m.append(i); return () => i.remove();
    },
    /** draw(text of a reply) gives an element or null; without draw every strip goes. Nothing is written into the chat. */
    faces(draw) {
      const box = el('#chat'); if (!box?.querySelectorAll) return; const chat = ctx()?.chat || []; if (!draw) { for (const e of box.querySelectorAll('.bc-strip')) e.remove(); return; }
      for (const m of [...box.querySelectorAll('.mes')].slice(-40)) { const x = chat[Number(m.getAttribute('mesid'))], t = m.querySelector('.mes_text'), old = m.querySelector('.bc-strip'); if (!t) continue; if (!x || x.is_user || x.is_system) { old?.remove(); continue; } const s = String(x.mes || ''), key = `${s.length}|${s.slice(0, 400)}`; if (old?.bcKey === key) continue; const n = draw(s); old?.remove(); if (n) { n.bcKey = key; t.before(n); } }
    },
    /** Puts words into the message box. Never sends them. */
    type(text) { const t = el('#send_textarea'); if (!t) return; t.value = t.value.trim() ? `${t.value.trimEnd()} ${text}` : text; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); },

    // -------------------------------------------------------------- does SillyTavern let the world through?
    check() {
      const c = ctx(), ch = c?.characters?.[c.characterId], L = [], add = (id_, title, now, want, fix) => L.push({ id: id_, title, now, want, fix }); if (!ch) return L;
      const openai = c.mainApi === 'openai', oai = c.chatCompletionSettings || {}, k = (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n)), book = ch.data?.character_book, names = c.getWorldInfoNames?.();
      const world = ch.data?.extensions?.world || '', chosen = [...(el('#world_info')?.selectedOptions || [])].map((o) => o.textContent);
      if (book && names && !(world && names.includes(world)) && !chosen.includes(book.name)) add('book', 'The lorebook of this card', 'not linked', 'linked', async () => {
        const n = book.name || `${ch.name}'s Lorebook`; if (!names.includes(n)) { await c.saveWorldInfo(n, c.convertCharacterBook(book), true); await c.updateWorldInfoList?.(); } await c.writeExtensionField(c.characterId, 'world', n);
      });
      const allowed = c.extensionSettings?.character_allowed_regex; if (ch.data?.extensions?.regex_scripts?.length && Array.isArray(allowed) && !allowed.includes(ch.avatar)) add('regex', 'Its display rules', 'not allowed yet', 'allowed', async () => { allowed.push(ch.avatar); c.saveSettingsDebounced?.(); await c.reloadCurrentChat?.(); });
      const context = openai ? num(oai.openai_max_context) : num(c.maxContext), slider = openai ? '#openai_max_context' : '#max_context', top = num(el(slider)?.max);
      if (context && context < need.context && top > context) { const goal = Math.min(top, need.context); add('context', 'Context size', k(context), k(goal), () => put(slider, goal)); }
      const pct = num(el('#world_info_budget')?.value), cap = num(el('#world_info_budget_cap')?.value);
      if (pct != null && context) {
        const size = Math.max(context, Math.min(top || context, need.context)), want = Math.min(100, Math.ceil(need.book / size * 100)), room = Math.round(pct * context / 100), real = cap ? Math.min(cap, room) : room;
        if (real < Math.min(need.book, size * 0.9)) add('budget', 'Room for the lorebook', `${k(real)} tokens`, `${k(Math.round(Math.max(pct, want) * size / 100))} tokens`, () => { put('#world_info_budget', Math.max(pct, want)); if (cap && cap < need.book) put('#world_info_budget_cap', 0); });
      }
      const reply = openai ? num(oai.openai_max_tokens) : num(el('#amount_gen')?.value); if (reply && reply < need.reply) add('reply', 'Reply length', `${reply} tokens`, `${need.reply}`, () => put(openai ? '#openai_max_tokens' : '#amount_gen', need.reply));
      return L;
    },
    /** One tap. Remembers what the sliders were, so that undo() can put them back. */
    async fix() {
      const was = SLIDERS.map((s) => [s, el(s)?.value]).filter(([, v]) => v != null); for (const id_ of ['context', 'budget', 'reply', 'book', 'regex']) { const p = host.check().find((q) => q.id === id_); try { await p?.fix(); } catch (e) { console.warn(id, id_, e); } }
      ctx()?.saveSettingsDebounced?.(); return was;
    },
    undo(was) { for (const [s, v] of was || []) if (el(s)?.value !== v) put(s, v); ctx()?.saveSettingsDebounced?.(); },
  };
  return host;
}
const SLIDERS = ['#openai_max_context', '#max_context', '#world_info_budget', '#world_info_budget_cap', '#openai_max_tokens', '#amount_gen'];
