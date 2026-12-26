// Notstället – service worker. Gör appen tillgänglig helt utan nät.
const VERSION = '2026.12.26b';
const CACHE = 'notstallet-' + VERSION;
const FILES = ["./","./icons/apple-touch-icon.png","./icons/favicon-32.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./ljud/piano/A0.mp3","./ljud/piano/A1.mp3","./ljud/piano/A2.mp3","./ljud/piano/A3.mp3","./ljud/piano/A4.mp3","./ljud/piano/A5.mp3","./ljud/piano/A6.mp3","./ljud/piano/A7.mp3","./ljud/piano/C1.mp3","./ljud/piano/C2.mp3","./ljud/piano/C3.mp3","./ljud/piano/C4.mp3","./ljud/piano/C5.mp3","./ljud/piano/C6.mp3","./ljud/piano/C7.mp3","./ljud/piano/C8.mp3","./ljud/piano/Ds1.mp3","./ljud/piano/Ds2.mp3","./ljud/piano/Ds3.mp3","./ljud/piano/Ds4.mp3","./ljud/piano/Ds5.mp3","./ljud/piano/Ds6.mp3","./ljud/piano/Ds7.mp3","./ljud/piano/Fs1.mp3","./ljud/piano/Fs2.mp3","./ljud/piano/Fs3.mp3","./ljud/piano/Fs4.mp3","./ljud/piano/Fs5.mp3","./ljud/piano/Fs6.mp3","./ljud/piano/Fs7.mp3","./ljud/piano/README-salamander.txt","./manifest.webmanifest","./pdf.min.mjs","./pdf.worker.min.mjs","./standard_fonts/FoxitDingbats.pfb","./standard_fonts/FoxitFixed.pfb","./standard_fonts/FoxitFixedBold.pfb","./standard_fonts/FoxitFixedBoldItalic.pfb","./standard_fonts/FoxitFixedItalic.pfb","./standard_fonts/FoxitSerif.pfb","./standard_fonts/FoxitSerifBold.pfb","./standard_fonts/FoxitSerifBoldItalic.pfb","./standard_fonts/FoxitSerifItalic.pfb","./standard_fonts/FoxitSymbol.pfb","./standard_fonts/LICENSE_FOXIT","./standard_fonts/LICENSE_LIBERATION","./standard_fonts/LiberationSans-Bold.ttf","./standard_fonts/LiberationSans-BoldItalic.ttf","./standard_fonts/LiberationSans-Italic.ttf","./standard_fonts/LiberationSans-Regular.ttf","./verovio/verovio-toolkit-wasm.js","./wasm/jbig2.wasm","./wasm/jbig2_nowasm_fallback.js","./wasm/openjpeg.wasm","./wasm/openjpeg_nowasm_fallback.js","./wasm/qcms_bg.wasm","./wasm/quickjs-eval.js","./wasm/quickjs-eval.wasm"];
// Medlemsläget i medlem/ är en egen app som visas på hemsidan – den ska aldrig få hemskärmsappens filer
const SCOPE_SKIP = new URL('./medlem/', self.registration.scope).pathname;
// cache: 'reload' – hämta alltid färskt från servern, inte ur webbläsarens minne (GitHub Pages låter filer ligga kvar i 10 min)
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith(SCOPE_SKIP)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' ? await cache.match('./index.html') : null);
    if (hit) return hit;
    try { return await fetch(req); } catch { return new Response('Offline', { status: 503 }); }
  })());
});
