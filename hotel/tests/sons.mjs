// Niveau de chaque bruitage et de chaque musique, mesuré à la sortie du jeu (personne n'écoute : ce test voit seulement les sons muets ou trop forts) : node tests/sons.mjs
import { ouvre, AVANCE } from './h.mjs'; const { b, p, err } = await ouvre({ w: 300, h: 500, d: 1, init: AVANCE(20) }); await p.touchscreen.tap(20, 20); await p.waitForTimeout(300);
const [etat, q] = await p.evaluate(async () => {
  jeu.fige = true; son.silence(); son.init(); const c = son.ctx, sp = c.createScriptProcessor(1024, 1, 1); let pic = 0, som = 0, n = 0; sp.onaudioprocess = e => { const d = e.inputBuffer.getChannelData(0); for (const x of d) { const a = Math.abs(x); if (a > pic) pic = a; if (a > .003) { som += x * x; n++; } } }; son.sortie.connect(sp); sp.connect(c.destination);
  const attend = ms => new Promise(r => setTimeout(r, ms)), L = [], zero = () => { pic = som = n = 0; }, note = k => L.push([k, +pic.toFixed(2), +Math.sqrt(som / (n || 1)).toFixed(3)]); await attend(400);
  for (const k of son.noms) { zero(); son[k](); await attend(['victoire', 'perdu', 'baille', 'pleure', 'ascenseur', 'patatras', 'rugit', 'bravo'].includes(k) ? 1700 : 800); note(k); }
  for (const m of son.morceaux) for (const f of [0, 3]) { son.musique(m); son.feu(f); await attend(600); zero(); await attend(3000); note('♪ ' + m + (f ? ' poursuite' : '')); son.silence(); await attend(700); }
  return [c.state, L];
});
console.log('contexte', etat); for (let i = 0; i < q.length; i += 4) console.log(q.slice(i, i + 4).map(x => `${x[0].padEnd(20)} pic ${String(x[1]).padEnd(5)} moy ${String(x[2]).padEnd(6)}`).join(' | '));
const muets = q.filter(x => x[1] < .04), forts = q.filter(x => x[1] > 1.2); console.log('muets :', muets.map(x => x[0]).join(' ') || 'aucun', '· trop forts :', forts.map(x => x[0]).join(' ') || 'aucun', '· erreurs', err.length); await b.close(); process.exit(muets.length || err.length ? 1 : 0);
