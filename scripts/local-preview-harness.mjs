#!/usr/bin/env node
/**
 * Production-faithful local preview server harness for testing Vercel proxy.ts,
 * api/*.ts serverless functions, Upstash REST Redis Lua semantics, and built dist/ assets.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const PORT = Number(process.env.HARNESS_PORT || 4179);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
};

function startInMemoryUpstashRestServer() {
  const kv = new Map();
  const zsets = new Map();
  const expirations = new Map();

  function cleanupExpired(key) {
    const exp = expirations.get(key);
    if (exp && Date.now() >= exp) {
      kv.delete(key);
      expirations.delete(key);
    }
  }

  function execCommand(cmdArgs) {
    const [rawCmd, ...args] = cmdArgs;
    const cmd = String(rawCmd).toUpperCase();

    if (cmd === 'GET') {
      cleanupExpired(args[0]);
      return kv.has(args[0]) ? kv.get(args[0]) : null;
    }

    if (cmd === 'SET') {
      kv.set(args[0], String(args[1]));
      return 'OK';
    }

    if (cmd === 'MGET') {
      return args.map((k) => {
        cleanupExpired(k);
        return kv.has(k) ? kv.get(k) : null;
      });
    }

    if (cmd === 'ZADD') {
      const key = args[0];
      const score = Number(args[1]);
      const member = String(args[2]);
      if (!zsets.has(key)) zsets.set(key, new Map());
      zsets.get(key).set(member, score);
      return 1;
    }

    if (cmd === 'ZRANGE' || cmd === 'ZREVRANGE') {
      const key = args[0];
      const start = Number(args[1]);
      const stop = Number(args[2]);
      const hasRev =
        cmd === 'ZREVRANGE' ||
        args.slice(3).some((a) => String(a).toUpperCase() === 'REV');
      const entries = Array.from((zsets.get(key) || new Map()).entries());
      entries.sort((a, b) => (hasRev ? b[1] - a[1] : a[1] - b[1]));
      const slice = entries.slice(start, stop + 1).map(([m]) => m);
      return slice;
    }

    if (cmd === 'EVAL') {
      const script = String(args[0]);
      const numKeys = Number(args[1]);
      const keys = args.slice(2, 2 + numKeys);
      const argv = args.slice(2 + numKeys);

      // Rate-limit Lua script emulation
      if (script.includes("redis.call('INCR'")) {
        const key = keys[0];
        cleanupExpired(key);
        const curr = Number(kv.get(key) || 0) + 1;
        kv.set(key, String(curr));
        if (curr === 1) {
          expirations.set(key, Date.now() + Number(argv[0]) * 1000);
        }
        return curr;
      }

      // Atomic activation Lua script emulation
      if (script.includes('firstActivatedAt')) {
        const key = keys[0];
        const raw = kv.get(key);
        if (!raw) return JSON.stringify({ status: 'not_found' });
        const rec = JSON.parse(raw);
        const now = Number(argv[0]);
        if (rec.revokedAt !== null && rec.revokedAt !== undefined) {
          return JSON.stringify({ status: 'revoked', record: rec });
        }
        if (rec.firstActivatedAt === null || rec.firstActivatedAt === undefined) {
          rec.firstActivatedAt = now;
          rec.expiresAt = now + Number(rec.durationSeconds) * 1000;
          kv.set(key, JSON.stringify(rec));
          return JSON.stringify({ status: 'activated_now', record: rec });
        }
        if (now >= Number(rec.expiresAt)) {
          return JSON.stringify({ status: 'expired', record: rec });
        }
        return JSON.stringify({ status: 'already_active', record: rec });
      }
    }

    return null;
  }

  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let body = '';
      req.on('data', (c) => (body += c));
      req.on('end', () => {
        try {
          if (req.headers.authorization !== 'Bearer local_test_redis_token') {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Unauthorized' }));
            return;
          }
          const parsed = JSON.parse(body || '[]');
          const isPipeline = req.url?.startsWith('/pipeline') || req.url?.startsWith('/multi-exec');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          if (isPipeline && Array.isArray(parsed)) {
            res.end(JSON.stringify(parsed.map((c) => ({ result: execCommand(c) }))));
          } else {
            const result = execCommand(parsed);
            res.end(JSON.stringify({ result }));
          }
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    });

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({
        server,
        url: `http://127.0.0.1:${addr.port}`,
        token: 'local_test_redis_token',
      });
    });
  });
}

function compileServerEntrypoints(outDir) {
  const esbuildBin = path.join(ROOT, 'node_modules', '.bin', 'esbuild');
  const entrypoints = [
    path.join(ROOT, 'proxy.ts'),
    path.join(ROOT, 'api/review/status.ts'),
    path.join(ROOT, 'api/review/activate.ts'),
    path.join(ROOT, 'api/review/session.ts'),
    path.join(ROOT, 'api/admin/tokens.ts'),
    path.join(ROOT, 'api/admin/dev-session.ts'),
  ];

  execFileSync(
    esbuildBin,
    [
      ...entrypoints,
      '--bundle',
      '--format=esm',
      '--platform=node',
      '--target=node20',
      '--packages=external',
      `--outdir=${outDir}`,
      '--outbase=.',
    ],
    { stdio: 'inherit' },
  );
}

function serveStaticFile(res, filePath, extraHeaders = {}) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const buf = fs.readFileSync(filePath);
  const headers = { ...extraHeaders };
  headers['Content-Type'] = contentType;
  headers['Content-Length'] = String(buf.length);
  res.writeHead(200, headers);
  res.end(buf);
}

async function sendWebResponse(res, webRes) {
  const headers = {};
  const setCookies = [];
  webRes.headers.forEach((val, key) => {
    if (key.toLowerCase() === 'set-cookie') {
      setCookies.push(val);
    } else if (!key.toLowerCase().startsWith('x-middleware-')) {
      headers[key] = val;
    }
  });
  if (typeof webRes.headers.getSetCookie === 'function') {
    const rawCookies = webRes.headers.getSetCookie();
    if (rawCookies.length > 0) headers['Set-Cookie'] = rawCookies;
  } else if (setCookies.length > 0) {
    headers['Set-Cookie'] = setCookies;
  }
  const arrayBuf = await webRes.arrayBuffer();
  res.writeHead(webRes.status, headers);
  res.end(Buffer.from(arrayBuf));
}

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    console.error('Missing dist/ build. Run "npm run build" first.');
    process.exit(1);
  }

  const tmpOut = path.join(ROOT, 'node_modules', '.cache', 'preview-harness');
  fs.rmSync(tmpOut, { recursive: true, force: true });
  fs.mkdirSync(tmpOut, { recursive: true });
  compileServerEntrypoints(tmpOut);

  const redisMock = await startInMemoryUpstashRestServer();
  process.env.UPSTASH_REDIS_REST_URL = redisMock.url;
  process.env.UPSTASH_REDIS_REST_TOKEN = redisMock.token;
  process.env.CLIENT_PREVIEW_MODE = process.env.CLIENT_PREVIEW_MODE ?? 'true';
  process.env.SESSION_SECRET =
    process.env.SESSION_SECRET || 'local_test_session_secret_at_least_32_bytes_long';
  process.env.ADMIN_SECRET =
    process.env.ADMIN_SECRET || 'local_test_admin_secret_at_least_32_bytes_long';
  process.env.DEFAULT_PREVIEW_DURATION_SECONDS =
    process.env.DEFAULT_PREVIEW_DURATION_SECONDS || '60';

  const proxyMod = await import(pathToFileURL(path.join(tmpOut, 'proxy.js')).href);
  const apiModules = {
    '/api/review/status': await import(pathToFileURL(path.join(tmpOut, 'api/review/status.js')).href),
    '/api/review/activate': await import(pathToFileURL(path.join(tmpOut, 'api/review/activate.js')).href),
    '/api/review/session': await import(pathToFileURL(path.join(tmpOut, 'api/review/session.js')).href),
    '/api/admin/tokens': await import(pathToFileURL(path.join(tmpOut, 'api/admin/tokens.js')).href),
    '/api/admin/dev-session': await import(pathToFileURL(path.join(tmpOut, 'api/admin/dev-session.js')).href),
  };

  const server = http.createServer(async (req, res) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', async () => {
      try {
        const bodyBuf = Buffer.concat(chunks);
        const fullUrl = `http://127.0.0.1:${PORT}${req.url}`;
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) {
          if (Array.isArray(v)) {
            v.forEach((item) => headers.append(k, item));
          } else if (v !== undefined) {
            headers.set(k, v);
          }
        }
        const webReq = new Request(fullUrl, {
          method: req.method,
          headers,
          body:
            req.method !== 'GET' && req.method !== 'HEAD' && bodyBuf.length > 0
              ? bodyBuf
              : undefined,
        });

        const proxyRes = await proxyMod.default(webReq);
        const isNext = proxyRes.headers.get('x-middleware-next') === '1';

        if (!isNext) {
          await sendWebResponse(res, proxyRes);
          return;
        }

        const mergedHeaders = {};
        proxyRes.headers.forEach((val, key) => {
          if (!key.toLowerCase().startsWith('x-middleware-')) {
            mergedHeaders[key] = val;
          }
        });

        const pathname = new URL(fullUrl).pathname;

        // API Serverless routes
        const apiMod = apiModules[pathname];
        if (apiMod) {
          const handler = apiMod[req.method || 'GET'];
          if (!handler) {
            res.writeHead(405, { ...mergedHeaders, 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Method not allowed' }));
            return;
          }
          const apiRes = await handler(webReq);
          await sendWebResponse(res, apiRes);
          return;
        }

        // Exact vercel.json rewrite mapping
        let targetRel = pathname;
        if (pathname.startsWith('/review/') || pathname === '/preview-expired' || pathname.startsWith('/preview-expired/')) {
          targetRel = '/gate.html';
        }

        const safeRel = path.normalize(targetRel).replace(/^(\.\.(\/|\\|$))+/, '');
        let diskPath = path.join(DIST_DIR, safeRel);
        if (fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) {
          serveStaticFile(res, diskPath, mergedHeaders);
          return;
        }

        // SPA fallback -> index.html (not matching excluded static prefixes)
        const spaFallback = path.join(DIST_DIR, 'index.html');
        serveStaticFile(res, spaFallback, mergedHeaders);
      } catch (err) {
        console.error('[harness] Error handling request:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
    });
  });

  server.listen(PORT, '127.0.0.1', () => {
    console.log(`PREVIEW_HARNESS_READY http://127.0.0.1:${PORT}`);
    console.log(`REDIS_MOCK ${redisMock.url}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
