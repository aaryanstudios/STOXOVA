const CACHE_NAME = 'finsim-india-pwa-v10';
const APP_ROOT = '/FinSim-India/';

function isFinSimPage(html) {
  return typeof html === 'string' &&
    html.includes('id="authScreen"') &&
    html.includes('id="appShell"') &&
    html.includes('FinSim India');
}

function offlinePage() {
  return new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#071116">
<title>FinSim India · Offline</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#071116;color:#edf8f5;font:15px system-ui,sans-serif}
main{width:min(100%,430px);padding:28px;border:1px solid #24524e;border-radius:20px;background:#10232b;text-align:center}
h1{font-size:24px;margin:0 0 12px}p{color:#a6bfbb;line-height:1.6;font-size:13px}
button{margin-top:10px;padding:12px 18px;border:0;border-radius:10px;background:#55e6bd;color:#04261f;font-weight:800}
</style></head>
<body><main><h1>FinSim India</h1><p>The page could not be loaded. Check your internet connection and reload FinSim India.</p><button onclick="location.reload()">Reload page</button></main></body></html>`, {
    status: 503,
    headers: {'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'no-store'}
  });
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each asset independently so one missing icon cannot stop the new worker installing.
    const assets = [
      APP_ROOT,
      APP_ROOT + 'manifest.webmanifest',
      APP_ROOT + 'icons/icon-192.png',
      APP_ROOT + 'icons/icon-512.png'
    ];
    await Promise.all(assets.map(async path => {
      try {
        const response = await fetch(path, {cache:'no-store'});
        if (!response || !response.ok) return;
        if (path === APP_ROOT) {
          const html = await response.clone().text();
          if (!isFinSimPage(html)) return;
        }
        await cache.put(path, response);
      } catch (_) {
        // An unavailable optional asset should not block the app shell from installing.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('finsim-india-pwa-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' && url.pathname.startsWith(APP_ROOT)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache:'no-store'});
        if (response && response.ok) {
          const html = await response.clone().text();
          if (isFinSimPage(html)) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(APP_ROOT, response.clone()).catch(() => {});
            return response;
          }
        }
        return (await caches.match(APP_ROOT)) || offlinePage();
      } catch (_) {
        return (await caches.match(APP_ROOT)) || offlinePage();
      }
    })());
  }
});
