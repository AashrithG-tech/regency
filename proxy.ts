import { next } from '@vercel/functions';
import { sha256Hex } from './api/_lib/crypto.js';
import {
  clearSessionCookieHeader,
  createSecurityHeaders,
  getSessionSecret,
  isClientPreviewMode,
  isHttpsRequest,
} from './api/_lib/http.js';
import { validatePreviewSession } from './api/_lib/sessionValidator.js';
import {
  createRedisClient,
  evaluateRecordStatus,
  getTokenRecordByHash,
} from './api/_lib/store.js';

const GATE_ALLOWED_STATIC = new Set([
  '/gate.html',
  '/images/branding/regency-logo.jpg',
  '/favicon.ico',
]);

const GATE_ASSET_PATTERN = /^\/assets\/gate-[A-Za-z0-9_-]+\.(js|css)$/;
const REVIEW_PATH_PATTERN = /^\/review\/([A-Za-z0-9_-]{8,128})\/?$/;
const FILE_EXT_PATTERN = /\.[a-zA-Z0-9]{1,8}$/;

function isProtectedAssetOrApiRequest(pathname: string, accept: string): boolean {
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/images/') ||
    pathname.startsWith('/videos/') ||
    pathname === '/sitemap.xml' ||
    pathname === '/index.html'
  ) {
    return true;
  }
  if (FILE_EXT_PATTERN.test(pathname)) return true;
  if (accept.includes('application/json') && !accept.includes('text/html')) {
    return true;
  }
  return false;
}

function redirectTo(
  request: Request,
  targetPath: string,
  extraHeaders?: Record<string, string>,
): Response {
  const location = new URL(targetPath, request.url).toString();
  return new Response(null, {
    status: 307,
    headers: {
      Location: location,
      ...createSecurityHeaders({ previewMode: true }),
      ...(extraHeaders ?? {}),
    },
  });
}

function serviceUnavailableResponse(asJson: boolean): Response {
  const headers = createSecurityHeaders({ previewMode: true });
  if (asJson) {
    return new Response(
      JSON.stringify({
        error: 'Client preview access service is unavailable.',
      }),
      {
        status: 503,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          ...headers,
        },
      },
    );
  }
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Preview Unavailable | The Regency PU College</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#29171D;color:#FBF6EF;font-family:system-ui,sans-serif;padding:24px;text-align:center}.card{max-width:460px;border:1px solid rgba(199,166,106,.35);padding:32px;background:#211619}h1{margin:0 0 12px;font-size:22px;color:#C7A66A}p{margin:0;font-size:14px;line-height:1.6;opacity:.9}</style></head><body><div class="card"><h1>Preview Verification Unavailable</h1><p>Protected client preview access could not be verified. Please contact the LUCID development team.</p></div></body></html>`,
    {
      status: 503,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        ...headers,
      },
    },
  );
}

/**
 * Vercel Platform Routing Middleware (runs before CDN cache, static files, and SPA rewrites).
 * Enforces 60-minute server-side client preview gating across ALL HTML routes, JS bundles,
 * API endpoints, and direct image/video URLs when CLIENT_PREVIEW_MODE=true.
 */
export default async function proxy(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const { pathname } = url;
  const previewMode = isClientPreviewMode();

  // Production Mode: all temporary preview restrictions disabled
  if (!previewMode) {
    if (pathname.startsWith('/review/') || pathname.startsWith('/preview-expired')) {
      return new Response(null, {
        status: 302,
        headers: { Location: new URL('/', request.url).toString() },
      });
    }
    return next();
  }

  const securityHeaders = createSecurityHeaders({ previewMode: true });
  const secure = isHttpsRequest(request);

  // Prevent search engine indexing across entire review deployment
  if (pathname === '/robots.txt') {
    return new Response('User-agent: *\nDisallow: /\n', {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        ...securityHeaders,
      },
    });
  }

  // Review & admin endpoints perform their own token/HMAC/rate-limit enforcement
  if (
    pathname === '/api/review/status' ||
    pathname === '/api/review/activate' ||
    pathname === '/api/review/session' ||
    pathname.startsWith('/api/admin/')
  ) {
    return next({ headers: securityHeaders });
  }

  // Minimal public assets explicitly needed to render the Activation & Expired screens
  if (GATE_ALLOWED_STATIC.has(pathname) || GATE_ASSET_PATTERN.test(pathname)) {
    return next({ headers: securityHeaders });
  }

  // Dedicated Preview Access Expired page (served from isolated gate.html)
  if (pathname === '/preview-expired' || pathname === '/preview-expired/') {
    return next({ headers: securityHeaders });
  }

  // Client Preview Activation landing page: /review/<token> (NEVER activates on GET)
  if (pathname.startsWith('/review/')) {
    const match = REVIEW_PATH_PATTERN.exec(pathname);
    if (!match) {
      return redirectTo(request, '/preview-expired', {
        'Set-Cookie': clearSessionCookieHeader(secure),
      });
    }

    const secret = getSessionSecret();
    const redis = createRedisClient();
    if (!secret || !redis) {
      console.error('[proxy] Fail-closed on /review/: Missing SESSION_SECRET or Redis');
      return serviceUnavailableResponse(false);
    }

    try {
      const tokenHash = await sha256Hex(match[1]);
      const record = await getTokenRecordByHash(redis, tokenHash);
      const status = evaluateRecordStatus(record, Date.now());

      if (status === 'invalid' || status === 'revoked' || status === 'expired') {
        return redirectTo(request, '/preview-expired', {
          'Set-Cookie': clearSessionCookieHeader(secure),
        });
      }

      return next({
        headers: {
          ...securityHeaders,
          'Referrer-Policy': 'no-referrer',
        },
      });
    } catch (error) {
      console.error('[proxy] Redis lookup failed on /review/', error);
      return serviceUnavailableResponse(false);
    }
  }

  // ALL remaining URLs (pages, JS bundles, CSS, images, videos, sitemap, etc.)
  const session = await validatePreviewSession(request);
  const accept = request.headers.get('accept') || '';
  const assetOrApi = isProtectedAssetOrApiRequest(pathname, accept);

  if (session.misconfigured) {
    return serviceUnavailableResponse(assetOrApi);
  }

  if (!session.valid) {
    const clearHeader = clearSessionCookieHeader(secure);

    if (assetOrApi) {
      return new Response(
        JSON.stringify({
          error: 'Preview access required or expired.',
          reason: session.reason,
        }),
        {
          status: 403,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Set-Cookie': clearHeader,
            ...securityHeaders,
          },
        },
      );
    }

    return redirectTo(request, '/preview-expired', {
      'Set-Cookie': clearHeader,
    });
  }

  return next({
    headers: {
      ...securityHeaders,
      Vary: 'Cookie',
    },
  });
}
