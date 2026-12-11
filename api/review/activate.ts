import { sha256Hex, signSessionPayload } from '../_lib/crypto.js';
import {
  buildSessionCookieHeader,
  clearSessionCookieHeader,
  getClientIp,
  getSessionSecret,
  isClientPreviewMode,
  isHttpsRequest,
  jsonResponse,
} from '../_lib/http.js';
import {
  activateTokenAtomic,
  checkRateLimit,
  createRedisClient,
} from '../_lib/store.js';

/**
 * Atomically activates a client preview token on explicit button press (`POST`),
 * setting `expiresAt = firstActivatedAt + durationSeconds * 1000` once and forever.
 * Subsequent presses on any device/incognito window within the window restore the same expiry.
 */
export async function POST(request: Request): Promise<Response> {
  const secure = isHttpsRequest(request);

  if (!isClientPreviewMode()) {
    return jsonResponse({
      ok: true,
      previewMode: false,
      redirectTo: '/',
    });
  }

  const secret = getSessionSecret();
  const redis = createRedisClient();

  if (!secret || !redis) {
    console.error('[preview-activate] Missing SESSION_SECRET or Redis credentials');
    return jsonResponse(
      {
        ok: false,
        state: 'service_unavailable',
        error: 'Preview validation service unavailable.',
      },
      503,
    );
  }

  try {
    const ip = getClientIp(request);
    const rl = await checkRateLimit(redis, 'review_activate', ip, 20, 60);
    if (!rl.allowed) {
      return jsonResponse(
        {
          ok: false,
          state: 'rate_limited',
          error: 'Too many activation attempts. Please wait a minute and try again.',
        },
        429,
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return jsonResponse({ ok: false, state: 'invalid', error: 'Invalid JSON body.' }, 400);
    }

    const token =
      typeof (rawBody as { token?: unknown })?.token === 'string'
        ? ((rawBody as { token: string }).token).trim()
        : '';

    if (!/^[A-Za-z0-9_-]{8,128}$/.test(token)) {
      return jsonResponse(
        { ok: false, state: 'invalid', error: 'Invalid preview token.' },
        403,
        { 'Set-Cookie': clearSessionCookieHeader(secure) },
      );
    }

    const tokenHash = await sha256Hex(token);
    const serverNow = Date.now();
    const result = await activateTokenAtomic(redis, tokenHash, serverNow);

    if (result.status === 'not_found' || !result.record) {
      return jsonResponse(
        { ok: false, state: 'invalid', error: 'Preview link is invalid.' },
        403,
        { 'Set-Cookie': clearSessionCookieHeader(secure) },
      );
    }

    if (result.status === 'revoked') {
      return jsonResponse(
        {
          ok: false,
          state: 'revoked',
          error: 'This preview link has been revoked.',
        },
        403,
        { 'Set-Cookie': clearSessionCookieHeader(secure) },
      );
    }

    if (result.status === 'expired' || !result.record.expiresAt) {
      return jsonResponse(
        {
          ok: false,
          state: 'expired',
          error: 'Your 60-minute preview access has expired.',
        },
        403,
        { 'Set-Cookie': clearSessionCookieHeader(secure) },
      );
    }

    const remainingMs = Math.max(0, result.record.expiresAt - serverNow);
    const maxAgeSeconds = Math.ceil(remainingMs / 1000);

    if (maxAgeSeconds <= 0) {
      return jsonResponse(
        {
          ok: false,
          state: 'expired',
          error: 'Your 60-minute preview access has expired.',
        },
        403,
        { 'Set-Cookie': clearSessionCookieHeader(secure) },
      );
    }

    const signedCookie = await signSessionPayload(
      {
        sid: result.record.sessionId,
        th: result.record.tokenHash,
        exp: result.record.expiresAt,
      },
      secret,
    );

    return jsonResponse(
      {
        ok: true,
        state: result.status,
        sessionId: result.record.sessionId,
        serverNow,
        firstActivatedAt: result.record.firstActivatedAt,
        expiresAt: result.record.expiresAt,
        remainingMs,
        redirectTo: '/',
      },
      200,
      {
        'Set-Cookie': buildSessionCookieHeader(signedCookie, maxAgeSeconds, secure),
      },
    );
  } catch (error) {
    console.error('[preview-activate] Failed during preview activation', error);
    return jsonResponse(
      {
        ok: false,
        state: 'service_unavailable',
        error: 'Unable to activate preview session.',
      },
      503,
    );
  }
}
