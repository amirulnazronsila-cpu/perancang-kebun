/* Offline copy, and one small card that says how to put the app on the Home Screen (never shown once it is installed). */
(function () {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  var on = matchMedia('(display-mode: standalone)').matches || navigator.standalone, KEY = 'kebun-install', ask = null, el = null;
  try { if (localStorage.getItem(KEY)) on = true; } catch (e) {}
  if (on) return;
  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var st = document.createElement('style');
  st.textContent = '.kb-in{display:flex;align-items:center;gap:12px;margin:12px 12px 0;padding:10px 8px 10px 14px;border-radius:18px;background:#E3EFE6;color:#1D1D1F;font:15px/1.4 Inter,-apple-system,sans-serif}.kb-in span{flex:1}.kb-in button{min-height:44px;border:0;border-radius:999px;padding:0 16px;background:#2F6F4E;color:#fff;font:500 15px Inter,-apple-system,sans-serif}.kb-in .x{background:none;color:#5B5B60;padding:0 12px}';
  document.head.appendChild(st);
  function draw() {
    if (!el) { el = document.createElement('div'); el.className = 'kb-in'; document.body.insertBefore(el, document.body.firstChild); }
    el.textContent = '';
    var s = document.createElement('span');
    s.textContent = ask ? GP.t('Put this app on your Home Screen.', 'Letakkan aplikasi ini di skrin utama telefon.') : GP.t('To get the app: tap Share, then "Add to Home Screen".', 'Untuk dapatkan aplikasi: tekan butang Kongsi, kemudian "Add to Home Screen" (Tambah ke Skrin Utama).');
    el.appendChild(s);
    if (ask) { var b = document.createElement('button'); b.textContent = GP.t('Install', 'Pasang'); b.onclick = function () { ask.prompt(); ask.userChoice.then(function (r) { if (r.outcome === 'accepted') gone(); }); }; el.appendChild(b); }
    var x = document.createElement('button'); x.className = 'x'; x.textContent = '\u2715'; x.setAttribute('aria-label', GP.t('Close', 'Tutup')); x.onclick = gone; el.appendChild(x);
  }
  function gone() { try { localStorage.setItem(KEY, '1'); } catch (e) {} if (el) el.remove(); el = null; }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; draw(); });
  addEventListener('appinstalled', gone);
  if (ios) draw();
  GP.subs.push(function () { if (el) draw(); });
})();
