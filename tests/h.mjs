// Outils communs. Avant un test : `python3 -m http.server 8127 -d public` (ou tout autre serveur), puis `node tests/<nom>.mjs`. Les captures vont dans tests/captures.
import { createRequire } from 'node:module'; import { mkdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const pw = process.env.PLAYWRIGHT || 'playwright'; export const { chromium } = await import(pw).catch(() => createRequire(import.meta.url)(pw));
export const ADRESSE = process.env.MEYSSA || 'http://localhost:8127/', CAPTURES = fileURLToPath(new URL('./captures/', import.meta.url)); mkdirSync(CAPTURES, { recursive: true });
export async function ouvre({ w = 390, h = 844, d = 2, touch = true, url = ADRESSE, init, langue = 'fr' } = {}) {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: d, hasTouch: touch, isMobile: touch, locale: langue }), p = await c.newPage(), err = [];
  p.on('pageerror', e => { err.push(e.message); console.log('[ERREUR]', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')); });
  p.on('console', m => { const t = m.text(); if (m.type() === 'error' && !/favicon|ERR_FILE_NOT_FOUND|404/.test(t)) { err.push(t); console.log('[console]', t.slice(0, 400)); } });
  if (init) await p.addInitScript(init);
  const t0 = Date.now(); await p.goto(url); await p.waitForFunction('document.body.classList.contains("pret")', null, { timeout: 90000 });
  const doigt = async id => { const r = await p.locator(id).boundingBox(); await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); };
  const photo = async nom => { await p.evaluate(() => { jeu.fige = true; return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }); await p.waitForTimeout(60); await p.evaluate(() => jeu.rend()); await p.screenshot({ path: `${CAPTURES}${nom}.png` }); await p.evaluate(() => { jeu.fige = false; }); };
  return { b, c, p, err, doigt, photo, t: Date.now() - t0 };
}
// une sauvegarde bien avancée, pour voir tous les écrans : n chantiers faits
export const AVANCE = (n = 34, langue = 'fr', plus = {}) => `try { localStorage.setItem('meyssa-patatras', JSON.stringify(Object.assign({ langue: '${langue}', et: Array.from({ length: ${n} }, (_, i) => 1 + (i * 7 + 2) % 3), vus: { p: 1, s: 1, ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => ['i' + i, 1])) }, bande: [20, ...Array.from({ length: ${Math.floor(n / 10)} }, (_, i) => i), ...[12, 16, 23, 15, 11, 19].slice(0, ${Math.min(6, Math.ceil(n / 6))})], equipe: ${n ? 20 : -1}, boulons: ${n * 9}, chapeaux: ['casque', 'canard'], tetes: { 20: 'casque', 0: 'canard' }, q: ${Math.min(9, Math.floor(n / 10))}, prog: 1 }, ${JSON.stringify(plus)}))); } catch { }`;
