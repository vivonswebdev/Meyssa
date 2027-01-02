/* ───────── Jouer sans Internet ─────────
   Après la première ouverture, tout le jeu est gardé dans l'appareil (sw.js). Un petit mot le dit une seule fois, quand c'est vraiment fait ; un autre rassure quand on lance le jeu sans réseau.
   Il n'apparaît que sur l'écran d'accueil et ne bloque jamais le doigt. */
const MOTS_HORS = { fr: ['Jeu gardé dans l’appareil : il marche maintenant sans Internet.', 'Sans Internet : tout le jeu fonctionne.'], nl: ['Het spel staat op dit toestel: het werkt nu zonder internet.', 'Zonder internet: het hele spel werkt.'], en: ['Game saved on this device: it now works without internet.', 'No internet: the whole game works.'], ar: ['حُفظت اللعبة في الجهاز: تعمل الآن بدون إنترنت.', 'بدون إنترنت: اللعبة كلها تعمل.'] };
function horsLigne(cle, accueil) {
  const sw = navigator.serviceWorker; if (!sw || !/^https:$/.test(location.protocol) || /claude/.test(location.hostname)) return;
  const visible = () => { const e = document.querySelector(accueil), s = e && getComputedStyle(e); return !!s && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .5 && e.getClientRects().length > 0; };
  const dit = (i, fait) => { if (!visible()) return void setTimeout(dit, 1500, i, fait); fait?.(); const d = document.createElement('div'), l = MOTS_HORS[document.documentElement.lang] ? document.documentElement.lang : 'fr'; d.id = 'motHors'; d.setAttribute('role', 'status'); d.dir = l === 'ar' ? 'rtl' : 'ltr'; d.textContent = '✓ ' + MOTS_HORS[l][i]; d.style.cssText = 'position:fixed;z-index:999;pointer-events:none;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translate(-50%,90px);transition:transform .45s cubic-bezier(.2,1.3,.4,1);width:max-content;max-width:min(86vw,460px);box-sizing:border-box;padding:11px 18px;border-radius:18px;background:#15122a;color:#fff;border:2px solid #7be8a4;font:700 15px/1.35 system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.4)'; document.body.appendChild(d); requestAnimationFrame(() => requestAnimationFrame(() => { d.style.transform = 'translate(-50%,0)'; })); setTimeout(() => { d.style.transform = 'translate(-50%,120px)'; setTimeout(() => d.remove(), 600); }, 5200); };
  navigator.storage?.persist?.().catch(() => {}); // demande à l'appareil de ne pas effacer la copie ni la sauvegarde
  sw.register('sw.js').catch(() => {});
  if (!navigator.onLine) { if (sw.controller) dit(1); return; }
  let deja = false; try { deja = !!localStorage.getItem(cle); } catch { deja = true; }
  if (!deja) sw.ready.then(() => dit(0, () => { try { localStorage.setItem(cle, '1'); } catch { } }));
}
