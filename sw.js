// Safari Speak offline support. Pages and photos are saved on first visit and refreshed in the background.
// Change VERSION if you ever want every visitor to throw away their saved copy.
const VERSION = "ss-v49";
const PRECACHE = [
 "./",
 "index.html",
 "phrasebook.html",
 "thanks.html",
 "manifest.webmanifest",
 "favicon.ico",
 "getting-around-nairobi-and-beyond.html",
 "money-and-mpesa-for-visitors.html",
 "what-to-pack-for-a-kenya-safari.html",
 "amboseli.html",
 "nairobi-national-park.html",
 "tsavo.html",
 "samburu.html",
 "naivasha-hells-gate.html",
 "mombasa-fort-jesus.html",
 "tarangire-lake-manyara.html",
 "diani-beach.html",
 "lake-nakuru.html",
 "lamu-old-town.html",
 "maasai-mara.html",
 "mount-kilimanjaro.html",
 "ngorongoro-crater.html",
 "serengeti.html",
 "zanzibar.html",
 "safari-speak-10-phrases.pdf",
 "amboseli.webp",
 "nairobi-national-park.webp",
 "giraffe-centre.webp",
 "tsavo.webp",
 "samburu.webp",
 "naivasha-hells-gate.webp",
 "white-sand-coast.webp",
 "rift-valley-lake.webp",
 "mombasa-fort-jesus.webp",
 "tarangire-lake-manyara.webp",
 "lake-manyara.webp",
 "diani-beach.webp",
 "icon-180.png",
 "icon-192.png",
 "icon-48.png",
 "icon-512.png",
 "lake-nakuru.webp",
 "lamu-old-town.webp",
 "logo-256-dark.png",
 "logo-256.png",
 "maasai-mara.webp",
 "mount-kilimanjaro.webp",
 "ngorongoro-crater.webp",
 "og-image.png",
 "serengeti.webp",
 "teacher.webp",
 "zanzibar.webp"
];
self.addEventListener("install", function(e){
  e.waitUntil((async function(){ const c = await caches.open(VERSION); await Promise.all(PRECACHE.map(function(u){ return c.add(u).catch(function(){}); })); await self.skipWaiting(); })());
});
self.addEventListener("activate", function(e){
  e.waitUntil((async function(){ for (const k of await caches.keys()) { if (k.indexOf("ss-") === 0 && k !== VERSION) await caches.delete(k); } await self.clients.claim(); })());
});
self.addEventListener("fetch", function(e){
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || (url.pathname.indexOf("/video/") > -1 || /\.(mp4|vtt)$/.test(url.pathname))) return;
  e.respondWith(req.headers.has("range") ? ranged(req) : swr(e, req));
});
async function swr(e, req){
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req, {ignoreSearch: true});
  const net = fetch(req).then(function(r){ if (r && r.ok && r.type === "basic") cache.put(req, r.clone()); return r; }).catch(function(){ return null; });
  if (hit) { e.waitUntil(net); return hit; }
  const r = await net;
  if (r) return r;
  if (req.mode === "navigate") { const home = await cache.match("index.html"); if (home) return home; }
  return Response.error();
}
async function ranged(req){
  const cache = await caches.open(VERSION);
  let res = await cache.match(req.url);
  if (!res) { try { const full = await fetch(req.url); if (full.ok) { cache.put(req.url, full.clone()); res = full; } } catch (err) {} }
  if (!res) return fetch(req);
  const buf = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
  const start = m && m[1] ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {status: 206, statusText: "Partial Content", headers: {"Content-Type": res.headers.get("Content-Type") || "mpeg", "Content-Range": "bytes " + start + "-" + end + "/" + buf.byteLength, "Content-Length": String(end - start + 1)}});
}
