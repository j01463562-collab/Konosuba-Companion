// Entry for SillyTavern (manifest.json points here).
import { start, ID } from './app.js';
import { stHost } from './host_st.js';

const NEED = { book: 27000, context: 64000, reply: 900 };                              // what KonoSuba wants: measured with tools/lw_sim.js, see the starter world's report
let stop = null;
const run = () => { stop?.(); stop = start(stHost({ id: ID, need: NEED, here: new URL('.', import.meta.url).href })); };

const c = globalThis.SillyTavern?.getContext?.(), E = c?.eventTypes || c?.event_types;
if (c) c.eventSource.once(E.APP_READY, run);                                          // fires at once if the app is ready already
/** SillyTavern calls this when the extension is switched off (manifest.json, "hooks"). */
export function disable() { stop?.(); stop = null; }
