const C = "douze-nuits-07cc63a18c";
const A = ["./", "index.html", "contenu.js", "manifest.webmanifest", "fonts/dmsans-ext.woff2", "fonts/dmsans.woff2", "fonts/parfumerie.woff2", "fonts/tan.woff2", "fonts/versailles.woff2", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/DrawSVGPlugin.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Flip.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Draggable.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/InertiaPlugin.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/CustomEase.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/CustomWiggle.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Physics2DPlugin.min.js", "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/MotionPathPlugin.min.js", "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const local = new URL(e.request.url).origin === location.origin;
  e.respondWith(local
    ? fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request))
    : caches.match(e.request).then(r => r || fetch(e.request)));
});
