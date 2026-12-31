// Entry for Lumiverse, the half in the page. tools/build.mjs makes dist/frontend.js of it.
import { start } from './app.js';
import { lumiHost } from './host_lumi.js';
import css from './style.css';

const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/></svg>';
/** Called when the extension is switched on. What it returns is called when it is switched off. */
export function setup(L) {
  const bare = L.dom.addStyle(css), stop = start(lumiHost(L, { name: 'KonoSuba Companion', about: 'Portraits, maps, story timeline, quests, news, achievements and music for the KonoSuba world card.', icon: ICON }));
  return () => { stop(); bare(); };
}
