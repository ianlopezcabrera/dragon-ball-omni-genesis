(() => {
  'use strict';
  // The actual loaded HTML is the source of truth. No duplicate build number.
  const interval = 120000, confirmation = 15000;
  const indexURL = new URL('index.html', document.baseURI);
  const storageKey = 'og.releaseWatch.dismissed.v2';

  function signature(doc) {
    if (!doc.querySelector('#app')) return null;
    const assets = [];
    let app = false;
    for (const el of doc.querySelectorAll('script[src], link[rel~="stylesheet"][href]')) {
      const raw = el.getAttribute(el.tagName === 'SCRIPT' ? 'src' : 'href');
      if (!raw) continue;
      let url;
      try { url = new URL(raw, indexURL); } catch { continue; }
      if (url.origin !== indexURL.origin || !url.pathname.startsWith(new URL('.', indexURL).pathname)) continue;
      const rel = url.pathname.slice(new URL('.', indexURL).pathname.length);
      if (!/^(scripts|styles)\//.test(rel)) continue;
      if (el.tagName === 'SCRIPT' && rel === 'scripts/app.js') app = true;
      assets.push([el.tagName, rel, url.search, el.getAttribute('type') || '', el.getAttribute('media') || '']);
    }
    if (!app) return null;
    // Capture static inline CSS before the other deferred app scripts run.
    const styles = [...doc.head.querySelectorAll('style')].map(el => [el.id, el.textContent]);
    return JSON.stringify([assets, styles]);
  }

  const loaded = signature(document);
  if (!loaded) return;
  let busy = false, last = -Infinity, candidate = null, candidateAt = 0;
  let confirmed = null, notice = null, timer = null, dismissed = null;
  try { dismissed = sessionStorage.getItem(storageKey); } catch {}

  function hide() { notice?.remove(); notice = null; }
  function clearCandidate() {
    candidate = null; confirmed = null; candidateAt = 0;
    hide();
  }
  function nextDelay() {
    return (candidate && candidate !== confirmed ? Math.max(last, candidateAt) + confirmation : last + interval) - Date.now();
  }
  function schedule() {
    clearTimeout(timer); timer = null;
    if (!document.hidden) timer = setTimeout(() => { timer = null; void check(); }, Math.max(0, nextDelay()));
  }
  function display(target) {
    if (notice || target === dismissed) return;
    const el = document.createElement('aside');
    el.className = 'release130-notice';
    el.setAttribute('role', 'status');
    const text = document.createElement('span');
    text.textContent = 'Hay cambios en la web. Guarda tus cambios pendientes antes de recargar.';
    const reload = document.createElement('button');
    reload.type = 'button'; reload.textContent = 'Recargar';
    reload.onclick = () => {
      if (document.querySelector('[data-saving158="1"]')) {
        text.textContent = 'Hay una operación guardándose. Espera a que termine antes de recargar.';
        return;
      }
      // The existing beforeunload handler protects unsaved forms; never reload automatically.
      location.reload();
    };
    const close = document.createElement('button');
    close.type = 'button'; close.textContent = 'Cerrar';
    close.onclick = () => {
      dismissed = target;
      try { sessionStorage.setItem(storageKey, target); } catch {}
      hide();
    };
    el.append(text, reload, close);
    document.body.append(el);
    notice = el;
  }
  function observe(target) {
    if (target === loaded) { clearCandidate(); return; }
    if (target !== candidate) {
      hide(); confirmed = null; candidate = target; candidateAt = Date.now();
      return;
    }
    if (Date.now() - candidateAt < confirmation) return;
    confirmed = target;
    display(target);
  }
  async function check() {
    const now = Date.now();
    if (document.hidden || busy) return;
    if (nextDelay() > 0) { schedule(); return; }
    last = now; busy = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(indexURL.href, { cache: 'no-store', credentials: 'same-origin', redirect: 'error', signal: controller.signal });
      if (!response.ok || !/text\/html/i.test(response.headers.get('content-type') || '')) throw Error('HTML unavailable');
      const html = await response.text();
      const target = signature(new DOMParser().parseFromString(html, 'text/html'));
      if (!target) throw Error('Invalid application HTML');
      observe(target);
    } catch {
      // A network failure, maintenance page or invalid response is not a release.
      if (candidate !== confirmed) clearCandidate();
    } finally { clearTimeout(timeout); busy = false; schedule(); }
  }
  document.addEventListener('visibilitychange', check);
  window.addEventListener('focus', check);
  void check();
})();
