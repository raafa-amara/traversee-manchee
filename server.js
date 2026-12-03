const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const SLOW = process.argv.includes('--slow');
const LATENCY = SLOW ? 2500 : 0;
const PUBLIC_DIR = path.join(__dirname, 'public');
const STORAGE_DIR = path.join(__dirname, 'storage');
const GUESTBOOK_FILE = path.join(STORAGE_DIR, 'guestbook.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

function readGuestbook() {
  try {
    return JSON.parse(fs.readFileSync(GUESTBOOK_FILE, 'utf8'));
  } catch (e) {
    return [
      { id: 'seed-1', name: 'Léa, 9 ans', message: 'Trop bien le quiz dans le tunnel !', at: Date.now() - 3600e3 },
      { id: 'seed-2', name: 'The Smiths', message: 'Lovely museum, we played memory all the way to Folkestone.', at: Date.now() - 7200e3 },
    ];
  }
}
function writeGuestbook(list) {
  fs.mkdirSync(STORAGE_DIR, { recursive: true });
  fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(list.slice(-200), null, 2));
}

function sendJSON(res, status, data) {
  res.writeHead(status, {
    'Content-Type': MIME['.json'],
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

function readBody(req, limit = 10 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error('payload too large'));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleApi(req, res, url) {
  if (LATENCY) await new Promise((r) => setTimeout(r, LATENCY));

  if (url.pathname === '/api/ping') {
    return sendJSON(res, 200, { ok: true, t: Date.now() });
  }

  if (url.pathname === '/api/guestbook' && req.method === 'GET') {
    const list = readGuestbook().slice(-50).reverse();
    return sendJSON(res, 200, list);
  }

  if (url.pathname === '/api/guestbook' && req.method === 'POST') {
    let payload;
    try {
      payload = JSON.parse(await readBody(req));
    } catch (e) {
      return sendJSON(res, 400, { error: 'JSON invalide' });
    }
    const name = String(payload.name || '').trim().slice(0, 40);
    const message = String(payload.message || '').trim().slice(0, 280);
    if (!name || !message) return sendJSON(res, 422, { error: 'Nom et message obligatoires' });

    const list = readGuestbook();

    const clientId = String(payload.clientId || '').slice(0, 64);
    if (clientId && list.some((m) => m.clientId === clientId)) {
      return sendJSON(res, 200, { ok: true, duplicate: true });
    }
    const entry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      clientId: clientId || undefined,
      name,
      message,
      at: Number(payload.writtenAt) || Date.now(),
    };
    list.push(entry);
    writeGuestbook(list);
    return sendJSON(res, 201, entry);
  }

  return sendJSON(res, 404, { error: 'Route inconnue' });
}

function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const filePath = path.normalize(path.join(PUBLIC_DIR, pathname));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': MIME['.txt'] });
      return res.end('404 — introuvable');
    }
    const ext = path.extname(filePath).toLowerCase();
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream' };

    headers['Cache-Control'] = path.basename(filePath) === 'sw.js' ? 'no-cache' : 'public, max-age=0';
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url).catch((e) => sendJSON(res, 500, { error: e.message }));
  } else if (req.method === 'GET' || req.method === 'HEAD') {
    serveStatic(req, res, url);
  } else {
    res.writeHead(405);
    res.end();
  }
});

server.listen(PORT, () => {
  console.log('');
  console.log('  Musée du Futur — mode « Traversée sous la Manche »');
  console.log(`  ➜  Ouvrez http://localhost:${PORT}`);
  if (SLOW) console.log(`  Mode lent : l'API répond en ${LATENCY} ms (connexion dégradée)`);
  console.log('  (Ctrl + C pour arrêter)');
  console.log('');
});
