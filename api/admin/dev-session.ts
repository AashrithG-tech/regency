import {
  generateSessionId,
  signSessionPayload,
} from '../_lib/crypto.js';
import {
  buildSessionCookieHeader,
  getClientIp,
  getSessionSecret,
  isHttpsRequest,
  jsonResponse,
  verifyAdminAuthorization,
} from '../_lib/http.js';
import { checkRateLimit, createRedisClient } from '../_lib/store.js';

/**
 * Authorized LUCID developer session endpoint.
 * Issues a revocable HttpOnly developer cookie without touching client preview tokens.
 */
export async function POST(request: Request): Promise<Response> {
  const secure = isHttpsRequest(request);

  try {
    const auth = await verifyAdminAuthorization(request);
    if (auth.misconfigured) {
      console.error('[admin-dev-session] ADMIN_SECRET missing');
      return jsonResponse({ error: 'Admin secret is not configured.' }, 503);
    }
    if (!auth.authorized) {
      return jsonResponse({ error: 'Unauthorized developer credentials.' }, 401);
    }

    const secret = getSessionSecret();
    const redis = createRedisClient();
    if (!secret || !redis) {
      console.error('[admin-dev-session] SESSION_SECRET or Redis unavailable');
      return jsonResponse({ error: 'Preview security backend unavailable.' }, 503);
    }

    const ip = getClientIp(request);
    const rl = await checkRateLimit(redis, 'admin_dev_session', ip, 20, 60);
    if (!rl.allowed) {
      return jsonResponse({ error: 'Rate limit exceeded.' }, 429);
    }

    let body: { durationHours?: number } = {};
    try {
      body = (await request.json()) as { durationHours?: number };
    } catch {
      body = {};
    }

    const durationHours =
      typeof body.durationHours === 'number' &&
      Number.isFinite(body.durationHours) &&
      body.durationHours >= 1 &&
      body.durationHours <= 72
        ? Math.floor(body.durationHours)
        : 12;

    const maxAgeSeconds = durationHours * 3600;
    const serverNow = Date.now();
    const expiresAt = serverNow + maxAgeSeconds * 1000;
    const sessionId = generateSessionId('dev');

    const signedCookie = await signSessionPayload(
      {
        sid: sessionId,
        th: 'dev_session',
        exp: expiresAt,
        dev: true,
      },
      secret,
    );

    return jsonResponse(
      {
        ok: true,
        isDeveloper: true,
        sessionId,
        expiresAt,
        durationHours,
      },
      200,
      {
        'Set-Cookie': buildSessionCookieHeader(signedCookie, maxAgeSeconds, secure),
      },
    );
  } catch (error) {
    console.error('[admin-dev-session] Failed to create developer session', error);
    return jsonResponse({ error: 'Failed to create developer session.' }, 500);
  }
}
