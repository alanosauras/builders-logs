// BigCommerce Script Manager loads this on storefront pages.
(() => {
  const site = new URL('https://alanosauras.github.io/builders-logs/');
  const frame = Array.from(document.querySelectorAll('iframe[src]')).find(el => {
    const url = new URL(el.src, location.href);
    return url.origin === site.origin && url.pathname.replace(/\/?$/, '/') === site.pathname;
  });
  if (!frame || frame.dataset.builderLogsConnected) return;
  frame.dataset.builderLogsConnected = 'true';
  Object.assign(frame.style, {display: 'block', width: '100%', border: '0'});
  frame.title = 'B&B Builder Logs';
  function connect() {
    frame.contentWindow.postMessage({type: 'builder-logs-connect'}, site.origin);
  }
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.origin !== site.origin) return;
    const msg = event.data;
    if (msg?.type === 'builder-logs-ready') connect();
    if (msg?.type === 'builder-logs-size' && Number.isSafeInteger(msg.height) && msg.height > 0) {
      frame.style.height = msg.height + 'px';
    }
    if (msg?.type === 'builder-logs-photo' && typeof msg.url === 'string') {
      const url = new URL(msg.url, site);
      if (url.origin !== site.origin || !/^\/builders-logs\/(photos|review-photos)\/[\w.-]+$/i.test(url.pathname)) return;
      const dialog = document.createElement('dialog');
      dialog.setAttribute('aria-label', 'Build photo');
      dialog.style.cssText = 'position:fixed;inset:0;margin:auto;padding:0;border:0;background:transparent;max-width:95vw;max-height:90vh';
      const image = document.createElement('img');
      image.style.cssText = 'display:block;max-width:94vw;max-height:88vh;object-fit:contain';
      image.src = url.href;
      image.alt = msg.alt || 'Build photo';
      const close = document.createElement('button');
      close.textContent = 'Close';
      close.style.cssText = 'position:absolute;right:5px;top:5px;background:white;color:black;padding:5px';
      dialog.append(image, close);
      document.body.append(dialog);
      dialog.addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => dialog.remove(), {once: true});
      dialog.showModal();
    }
  });
  frame.addEventListener('load', connect);
  connect();
})();
