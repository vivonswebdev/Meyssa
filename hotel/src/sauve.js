/* ───────── La mémoire du jeu : tout reste dans l'appareil ───────── */
const CLEF = 'meyssa-hotel', memoire = (() => { try { return JSON.parse(localStorage.getItem(CLEF)) || {}; } catch { return {}; } })();
const sauve = { langue: (navigator.language || 'fr').slice(0, 2), son: true, diff: 1, et: [], bonbons: 0, a: {}, vus: {}, records: {}, n: {}, monstres: {}, jour: 0, frere: 0, ...memoire, style: { peau: 1, cheveux: 0, coiffure: 'couettes', tenue: 'etoiles', chausson: 'lapin', acc: 'rien', ...(memoire.style || {}) } };
(function colle(o) { for (const k in o) typeof o[k] === 'string' ? o[k] = o[k].replace(/ ([:!?;»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : colle(o[k]); })(TEXTES.fr); // le français garde sa ponctuation collée au mot
if (!TEXTES[sauve.langue]) sauve.langue = 'fr'; let TX = TEXTES[sauve.langue]; const NIV = 48; sauve.et = Array.from({ length: NIV }, (_, i) => sauve.et[i] || 0);
function ecrit() { try { localStorage.setItem(CLEF, JSON.stringify(sauve)); } catch { } }
const remplit = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? ''), totalE = () => sauve.et.reduce((a, b) => a + b, 0), prochain = () => { const i = sauve.et.findIndex(e => !e); return i < 0 ? NIV - 1 : i; }, tenu = i => i === 0 || sauve.et[i - 1] > 0, aMoi = (r, k) => !PRIX_(r, k) || !!sauve.a[r + k], jourDe = () => floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), note = (k, n = 1) => { sauve.n[k] = (sauve.n[k] || 0) + n; };
const PRIX_ = (r, k) => r === 'tenue' ? TENUES.find(t => t.k === k)?.prix || 0 : PRIX[r]?.[k] || 0;
