/*!
 * Service worker — garde le site disponible sans réseau.
 * Stratégie : « réseau d'abord, cache en secours » avec délai maximal,
 * pour toujours avoir la dernière version en ligne ET un site qui marche hors ligne.
 *
 * Pour l'intégration : ajoutez les fichiers de votre site dans PRECACHE
 *    et changez VERSION à chaque mise en ligne.
 */
const VERSION = 'musee-futur-v3';
const LOCAL_API = 'musee-local-api';
const NETWORK_TIMEOUT = 3500; // ms avant de servir la copie locale

// Chemins relatifs à l'emplacement de sw.js
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon.svg',
  'css/musee.css',
  'js/musee.js',
  'data/expositions.json',
  'traversee/traversee.css',
  'traversee/traversee.js',
  'traversee/activities.js',
  'fonts/inter.woff2',
  'fonts/fraunces.woff2',
  'images/hero-tunnel.svg',
  'images/channel-section.svg',
  'images/expos/iphone.svg',
  'images/expos/tgv.svg',
  'images/expos/higgs.svg',
  'images/expos/crispr.svg',
  'images/expos/philae.svg',
  'images/expos/ligo.svg',
  'images/expos/fusee.svg',
  'images/expos/trounoir.svg',
  'images/expos/arnm.svg',
  'images/expos/alphafold.svg',
  'images/expos/webb.svg',
  'images/expos/fusion.svg',
  'images/expos/dart.svg',
  'images/expos/frontiere.svg',
  'images/expos/batterie.svg',
  'images/expos/recif.svg',
  'images/expos/lune.svg',
  'images/expos/traducteur.svg',
  'images/expos/europe4h.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== LOCAL_API).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/** Copie une réponse en cache en ajoutant l'en-tête x-tsm-cache (le module sait alors que c'est une copie). */
async function markCached(response) {
  const headers = new Headers(response.headers);
  headers.set('x-tsm-cache', '1');
  const body = await response.blob();
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms));
}

async function networkFirst(request) {
  const cache = await caches.open(VERSION);
  try {
    const response = await Promise.race([fetch(request), timeout(NETWORK_TIMEOUT)]);
    if (response && response.ok && response.type === 'basic') {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return markCached(cached);
    if (request.mode === 'navigate') {
      const shell = await cache.match('index.html');
      if (shell) return markCached(shell);
    }
    throw err;
  }
}

/* ---------------------------------------------------------------------
 * API locale de secours
 * Sur un hébergement statique (GitHub Pages, Netlify…), il n'y a pas de
 * serveur Node : /api/guestbook répond 404, 405 ou 501. Le service worker
 * répond alors lui-même, avec un livre d'or gardé sur l'appareil.
 * Si le réseau est coupé, l'erreur est transmise telle quelle : la file
 * d'attente du module garde l'envoi jusqu'au retour du réseau.
 * ------------------------------------------------------------------- */
const SEED = [
  { id: 'seed-1', name: 'Léa, 9 ans', message: 'Trop bien le quiz dans le tunnel !', at: Date.UTC(2026, 11, 3, 20, 0) },
  { id: 'seed-2', name: 'The Smiths', message: 'Lovely museum, we played memory all the way to Folkestone.', at: Date.UTC(2026, 11, 3, 19, 0) },
];

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, extra),
  });
}

async function readLocal() {
  const cache = await caches.open(LOCAL_API);
  const res = await cache.match('guestbook');
  return res ? res.json() : SEED.slice();
}

async function writeLocal(list) {
  const cache = await caches.open(LOCAL_API);
  await cache.put('guestbook', json(list.slice(-200)));
}

async function localApi(request, url, extraHeaders) {
  if (!url.pathname.endsWith('/api/guestbook')) return json({ error: 'Route inconnue' }, 404);
  if (request.method === 'GET') {
    const list = await readLocal();
    return json(list.slice(-50).reverse(), 200, extraHeaders);
  }
  if (request.method === 'POST') {
    let payload;
    try {
      payload = await request.json();
    } catch (e) {
      return json({ error: 'JSON invalide' }, 400);
    }
    const name = String(payload.name || '').trim().slice(0, 40);
    const message = String(payload.message || '').trim().slice(0, 280);
    if (!name || !message) return json({ error: 'Nom et message obligatoires' }, 422);
    const list = await readLocal();
    const clientId = String(payload.clientId || '').slice(0, 64);
    if (clientId && list.some((m) => m.clientId === clientId)) return json({ ok: true, duplicate: true });
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      clientId: clientId || undefined,
      name,
      message,
      at: Number(payload.writtenAt) || Date.now(),
    };
    list.push(entry);
    await writeLocal(list);
    return json(entry, 201);
  }
  return json({ error: 'Méthode non prise en charge' }, 405);
}

async function apiWithFallback(request, url) {
  const copy = request.clone();
  let response;
  try {
    response = await Promise.race([fetch(request), timeout(NETWORK_TIMEOUT * 2)]);
  } catch (err) {
    if (request.method !== 'GET') throw err;
    const cache = await caches.open(VERSION);
    const cached = await cache.match(request);
    if (cached) return markCached(cached);
    return localApi(copy, url, { 'x-tsm-cache': '1' });
  }
  if ([404, 405, 501].includes(response.status)) return localApi(copy, url);
  if (request.method === 'GET' && response.ok) {
    const cache = await caches.open(VERSION);
    cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // La sonde réseau ne doit jamais venir du cache
  if (url.pathname.endsWith('/api/ping')) return;
  if (url.pathname.includes('/api/')) {
    event.respondWith(apiWithFallback(request, url));
    return;
  }
  if (request.method !== 'GET') return;
  event.respondWith(networkFirst(request));
});
