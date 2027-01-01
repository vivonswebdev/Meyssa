// Outils communs. Avant un test : `python3 -m http.server 8141 -d public` (ou tout autre serveur), puis `node tests/<nom>.mjs`. Les captures vont dans tests/captures.
import { createRequire } from 'node:module'; import { mkdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const pw = process.env.PLAYWRIGHT || 'playwright'; export const { chromium } = await import(pw).catch(() => createRequire(import.meta.url)(pw));
export const ADRESSE = process.env.HOTEL || 'http://localhost:8141/', CAPTURES = fileURLToPath(new URL('./captures/', import.meta.url)); mkdirSync(CAPTURES, { recursive: true });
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
// une sauvegarde avancée : n niveaux faits
export const AVANCE = (n = 20, langue = 'fr', plus = {}) => `try { localStorage.setItem('meyssa-hotel', JSON.stringify(Object.assign({ langue: '${langue}', et: Array.from({ length: ${n} }, (_, i) => 1 + (i * 7 + 2) % 3), bonbons: ${n * 21}, vus: { intro: 1, bouge: 1, sonne: 9, cours: 9, cache: 9, oreiller: 9, encorePlus: 9, bcasse: 9, bmoustache: 9, bdoudou: 9, bbouh: 9, bstrike: 9, bpaf: 9 }, n: { sonne: ${n * 5}, casse: ${n * 3}, moustache: ${n}, doudou: ${n}, bouh: ${n >> 1}, comboMax: 7, dodo: 3 }, monstres: { dodo: 1, bigoudi: 1, puce: 1, ronfle: 1, mannequin: 1 } }, ${JSON.stringify(plus)}))); } catch { }`;
