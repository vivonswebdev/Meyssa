/* ───────── La mémoire du jeu : tout reste dans l'appareil ───────── */
const CLEF = 'meyssa-patatras', memoire = (() => { try { return JSON.parse(localStorage.getItem(CLEF)) || {}; } catch { return {}; } })();
const sauve = { langue: (navigator.language || 'fr').slice(0, 2), son: true, voix: false, limite: 0, et: [], sav: {}, revoir: [], tables: {}, jours: {}, bande: [], equipe: -1, boulons: 0, tetes: {}, chapeaux: [], cartons: 0, prog: 0, vus: {}, records: {}, noms: null, q: 0, defi: 0, ...memoire };
(function colle(o) { for (const k in o) typeof o[k] === 'string' ? o[k] = o[k].replace(/ ([:!?;»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : colle(o[k]); })(TEXTES.fr); // le français garde sa ponctuation collée au mot
if (!TEXTES[sauve.langue]) sauve.langue = 'fr'; sauve.et = Array.from({ length: 100 }, (_, i) => sauve.et[i] || 0); let L = TEXTES[sauve.langue];
function ecrit() { try { localStorage.setItem(CLEF, JSON.stringify(sauve)); } catch { } }
const fait = (q, n = 10) => sauve.et.slice(q * 10, q * 10 + n).filter(Boolean).length, totalE = () => sauve.et.reduce((a, b) => a + b, 0), prochain = () => { const i = sauve.et.findIndex(e => !e); return i < 0 ? 99 : i; }, quartierOuvert = q => !q || sauve.et[q * 10 - 1] > 0, tenu = i => i % 10 === 0 ? quartierOuvert(i / 10) : sauve.et[i - 1] > 0;
const PALIERS = [0, 20, 60, 120, 200, 280], rangDe = (e = totalE()) => PALIERS.filter(p => e >= p).length - 1;
