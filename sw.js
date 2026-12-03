/* Fonctionnement hors ligne : les fichiers de l'application sont gardés sur le téléphone.
   Changer VERSION à chaque mise à jour pour que les joueurs reçoivent la nouvelle version.
   Les fichiers audio sont gardés à part (AUDIO_CACHE) : ils ne sont pas retéléchargés à chaque mise à jour.
   Si un fichier audio est modifié, changer aussi AUDIO_CACHE (et le même nom dans app.js). */
const VERSION = "epap-v6";
const AUDIO_CACHE = "epap-audio-v1";
const FILES = ["./", "index.html", "style.css", "data.js", "stories.js", "art.js", "audio.js", "app.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== AUDIO_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* Safari (iPhone) demande l'audio par morceaux (« Range ») : on renvoie le morceau demandé. */
async function withRange(req, res) {
  const range = req.headers.get("range");
  if (!range) return res;
  const blob = await res.blob(), size = blob.size;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : size - 1;
  if (!m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(blob.slice(start, end + 1), { status: 206, statusText: "Partial Content", headers: {
    "Content-Type": "audio/mpeg", "Content-Range": "bytes " + start + "-" + end + "/" + size,
    "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const ok = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ok) return;
  /* Audio : depuis le téléphone s'il est déjà gardé, sinon téléchargé puis gardé. */
  if (url.origin === location.origin && /\/audio\/[^/]+\.mp3$/.test(url.pathname)) {
    e.respondWith(caches.open(AUDIO_CACHE).then(async cache => {
      let res = await cache.match(url.pathname, { ignoreSearch: true }) || await cache.match(req, { ignoreSearch: true });
      if (!res) {
        try {
          res = await fetch(url.pathname);
          if (res && res.status === 200) cache.put(url.pathname, res.clone());
          else return res;
        } catch (err) { return Response.error(); }
      }
      return withRange(req, res);
    }));
    return;
  }
  /* Réponse immédiate depuis le téléphone, puis mise à jour en arrière-plan quand internet est disponible. */
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    if (res) return res;
    if (req.mode === "navigate") return cache.match("index.html");
    return Response.error();
  }));
});
