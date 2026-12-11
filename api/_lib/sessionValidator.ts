import { verifySessionCookieValue } from './crypto.js';
import {
  SESSION_COOKIE_NAME,
  getSessionSecret,
  isClientPreviewMode,
  parseCookies,
} from './http.js';
import { createRedisClient, getTokenRecordByHash } from './store.js';

export interface SessionValidationResult {
  previewMode: boolean;
  valid: boolean;
  reason:
    | 'production_mode'
    | 'active'
    | 'developer_active'
    | 'missing_cookie'
    | 'invalid_cookie'
    | 'invalid_session'
    | 'revoked'
    | 'not_activated'
    | 'expired'
    | 'service_unavailable';
  serverNow: number;
  sessionId?: string;
  tokenHash?: string;
  isDeveloper?: boolean;
  firstActivatedAt?: number | null;
  expiresAt?: number;
  remainingMs?: number;
  needsCookieRefresh?: boolean;
  misconfigured?: boolean;
}

export async function validatePreviewSession(
  request: Request,
): Promise<SessionValidationResult> {
  const serverNow = Date.now();

  if (!isClientPreviewMode()) {
    return {
      previewMode: false,
      valid: true,
      reason: 'production_mode',
      serverNow,
    };
  }

  const secret = getSessionSecret();
  const redis = createRedisClient();

  if (!secret || !redis) {
    console.error('[preview-security] Missing SESSION_SECRET or Upstash Redis credentials while CLIENT_PREVIEW_MODE=true');
    return {
      previewMode: true,
      valid: false,
      reason: 'service_unavailable',
      serverNow,
      misconfigured: true,
    };
  }

  const cookies = parseCookies(request.headers.get('cookie'));
  const rawCookie = cookies[SESSION_COOKIE_NAME];
  if (!rawCookie) {
    return {
      previewMode: true,
      valid: false,
      reason: 'missing_cookie',
      serverNow,
    };
  }

  const payload = await verifySessionCookieValue(rawCookie, secret);
  if (!payload) {
    return {
      previewMode: true,
      valid: false,
      reason: 'invalid_cookie',
      serverNow,
    };
  }

  try {
    // Authorized LUCID developer session (issued only via ADMIN_SECRET)
    if (payload.dev && payload.th === 'dev_session') {
      if (serverNow >= payload.exp) {
        return {
          previewMode: true,
          valid: false,
          reason: 'expired',
          serverNow,
        };
      }
      const revoked = await redis.get(`regency:preview:devrevoked:${payload.sid}`);
      if (revoked) {
        return {
          previewMode: true,
          valid: false,
          reason: 'revoked',
          serverNow,
        };
      }
      return {
        previewMode: true,
        valid: true,
        reason: 'developer_active',
        serverNow,
        sessionId: payload.sid,
        isDeveloper: true,
        expiresAt: payload.exp,
        remainingMs: Math.max(0, payload.exp - serverNow),
      };
    }

    const record = await getTokenRecordByHash(redis, payload.th);
    if (!record || record.sessionId !== payload.sid) {
      return {
        previewMode: true,
        valid: false,
        reason: 'invalid_session',
        serverNow,
      };
    }

    if (record.revokedAt !== null) {
      return {
        previewMode: true,
        valid: false,
        reason: 'revoked',
        serverNow,
        sessionId: record.sessionId,
      };
    }

    if (record.firstActivatedAt === null || record.expiresAt === null) {
      return {
        previewMode: true,
        valid: false,
        reason: 'not_activated',
        serverNow,
        sessionId: record.sessionId,
      };
    }

    if (serverNow >= record.expiresAt) {
      return {
        previewMode: true,
        valid: false,
        reason: 'expired',
        serverNow,
        sessionId: record.sessionId,
        firstActivatedAt: record.firstActivatedAt,
        expiresAt: record.expiresAt,
        remainingMs: 0,
      };
    }

    return {
      previewMode: true,
      valid: true,
      reason: 'active',
      serverNow,
      sessionId: record.sessionId,
      tokenHash: record.tokenHash,
      firstActivatedAt: record.firstActivatedAt,
      expiresAt: record.expiresAt,
      remainingMs: Math.max(0, record.expiresAt - serverNow),
      needsCookieRefresh: record.expiresAt > payload.exp,
    };
  } catch (error) {
    console.error('[preview-security] Failed to validate session against Redis', error);
    return {
      previewMode: true,
      valid: false,
      reason: 'service_unavailable',
      serverNow,
      misconfigured: true,
    };
  }
}
