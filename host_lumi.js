// Lumiverse behind the same small door: the half that runs in the page. The lines for the model are made by the other half, backend.js.
// Written against the extension documentation and the types package 0.6.88 (December 2026). Older hosts miss some functions, so each is asked for before it is used.
const HEAR = ['MESSAGE_SENT', 'MESSAGE_EDITED', 'MESSAGE_SWIPED', 'SWIPE_EDITED', 'MESSAGE_DELETED', 'GENERATION_ENDED', 'GENERATION_STOPPED'];

/** L: what Lumiverse hands to setup(). */
export function lumiHost(L, { name, about, icon }) {
  const off = [], waiting = new Map(), log = (e) => console.warn(`[${name}]`, e); const slots = new Map(), drop = (e) => { try { L.dom.uninject?.(e); } catch { /* gone already */ } e.remove?.(); }; let nr = 0, id = null, card = '', rows = [], kept = {}, hear = () => {}, alive = true, timer = 0;
  off.push(L.onBackendMessage((m) => { const w = waiting.get(m?.nr); if (w) { waiting.delete(m.nr); w(m); } }));
  const ask = (m) => new Promise((ok, no) => { const n = ++nr, t = setTimeout(() => { waiting.delete(n); no(new Error('the server half gives no answer')); }, 8000); waiting.set(n, (a) => { clearTimeout(t); if (a.error) no(new Error(a.error)); else ok(a.data); }); L.sendToBackend({ ...m, nr: n }); });
  const row = (m) => ({ user: !!m.is_user, hidden: !!(m.hidden ?? m.extra?.hidden), text: String(m.content ?? ''), id: m.id });

  /** The whole chat, straight from the app or, on an older one, by way of the server half. */
  async function load(want) {
    const list = await (L.messages.list ? L.messages.list(want) : ask({ t: 'chat', chat: want })); return [...(list || [])].sort((a, b) => (a.index_in_chat ?? 0) - (b.index_in_chat ?? 0)).map(row);
  }
  async function reread() {
    const now = L.getActiveChat(), want = now?.chatId || null;
    try {
      const fresh = want ? await load(want) : [];
      if (want !== id) { const [c, k] = await Promise.all([now?.characterId ? L.characters.get(now.characterId).catch(() => null) : null, want ? ask({ t: 'get', chat: want }).catch(() => null) : null]); card = c?.name || c?.data?.name || ''; kept = k || {}; }
      if (!alive || (L.getActiveChat()?.chatId || null) !== want) return;             // they have moved on while this was loading
      id = want; rows = fresh; hear('now');
    } catch (e) { log(e); }
  }
  const soon = (ms = 120) => { clearTimeout(timer); timer = setTimeout(reread, ms); };                // several events come at once; one look is enough
  const host = {
    name: 'Lumiverse', root: document.documentElement,                                // outside of body, which Lumiverse zooms: so the pointer and the panel agree
    url: (p) => L.assets?.url(p) ?? p, chat: () => rows, chatId: () => id || '', card: () => card, note() {},
    watch(fn) {
      hear = fn; const on = (e, f) => off.push(L.events.on(e, f)); on('CHAT_SWITCHED', () => soon(60)); for (const e of HEAR) on(e, (p) => { if (!p?.chatId || p.chatId === id) soon(); });
      reread(); return () => { alive = false; clearTimeout(timer); for (const f of off.splice(0)) f?.(); };
    },
    store: { get: () => ({ ...kept }), set(v) { kept = v; if (id) ask({ t: 'set', chat: id, data: v }).catch(log); } },
    faces(draw) {
      const D = L.dom; if (!D?.listMessageElements || !D.inject) return; if (!draw) { for (const e of slots.values()) drop(e); slots.clear(); return; } let list = []; try { list = D.listMessageElements(); } catch { return; }
      for (const { messageId, element } of list.slice(-40)) { const m = rows.find((r) => r.id === messageId), old = slots.get(messageId), key = m && `${m.text.length}|${m.text.slice(0, 400)}`; if (old && old.bcKey === key && old.isConnected && element.contains(old)) continue; if (old) { drop(old); slots.delete(messageId); } if (!m || m.user || m.hidden) continue; const n = draw(m.text); if (!n) continue; try { const s = D.inject(element, '<div class="bc-spot"></div>', 'afterbegin'); (s.querySelector?.('.bc-spot') || s).replaceChildren(n); s.bcKey = key; slots.set(messageId, s); } catch (e) { log(e); return; } }
    },
    settings(S) { ask({ t: 'settings', notes: S.notes !== false }).catch(log); },
    toast(title, text) {
      const b = document.createElement('b'), d = document.createElement('div'); b.textContent = title; b.style.display = 'block'; d.append(b, text); d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;right:16px;top:16px;z-index:10050;max-width:min(330px,90vw);padding:11px 15px;border-radius:12px;background:#20262b;color:#f2ede2;border:1px solid #475059;box-shadow:0 8px 30px #000a;font:14px/1.45 system-ui,sans-serif;cursor:pointer';
      for (const o of document.querySelectorAll('[data-bc-toast]')) d.style.top = `${Math.max(parseFloat(d.style.top) || 16, o.getBoundingClientRect().bottom + 8)}px`; d.dataset.bcToast = ''; host.root.append(d); const t = setTimeout(() => d.remove(), 6000); d.onclick = () => { clearTimeout(t); d.remove(); };
    },
    menu(label, fn) {
      const undo = []; try { const a = L.ui.registerInputBarAction({ id: 'open', label, iconSvg: icon }); a.onClick(fn); undo.push(() => a.destroy()); } catch (e) { log(e); }
      try {
        const t = L.ui.registerDrawerTab({ id: 'main', title: name, shortName: name.split(' ')[0].slice(0, 8), description: about, iconSvg: icon }), p = document.createElement('p'), b = document.createElement('button');
        p.textContent = about; b.type = 'button'; b.textContent = 'Open or close the panel'; b.style.cssText = 'font:inherit;padding:10px 14px;border-radius:10px;border:1px solid var(--lumiverse-border,#ffffff33);background:var(--lumiverse-fill-subtle,#ffffff14);color:inherit;cursor:pointer';
        b.onclick = fn; t.root.replaceChildren(p, b); t.root.style.padding = '14px'; undo.push(() => t.destroy());
      } catch (e) { log(e); }
      return () => { for (const f of undo) f(); };
    },
    type(text) { const c = L.composer, s = c?.getState(); if (s?.mounted) { c.setText(s.text.trim() ? `${s.text.trimEnd()} ${text}` : text); c.focus(); } else navigator.clipboard?.writeText(text).then(() => host.toast('Copied', 'Paste it into the message box.')).catch(log); },
    /** Lumiverse asks for permissions one by one. Without "interceptor" the panel works and the story just isn't reminded. */
    check: () => missing.map((p) => ({ id: p, title: 'Permission', now: `“${p}” not given`, want: 'given', fix: () => L.permissions.request([p]) })),
    async fix() { for (const p of [...missing]) try { await L.permissions.request([p]); } catch (e) { log(e); } await rights(); },
  };
  let missing = []; const rights = async () => { try { const g = await L.permissions.getGranted(); missing = (L.manifest?.permissions || []).filter((p) => !g.includes(p)); hear('now'); } catch (e) { log(e); } }; rights();
  return host;
}
