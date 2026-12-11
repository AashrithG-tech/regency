import { signSessionPayload } from '../_lib/crypto.js';
import {
  buildSessionCookieHeader,
  clearSessionCookieHeader,
  getSessionSecret,
  isHttpsRequest,
  jsonResponse,
} from '../_lib/http.js';
import { validatePreviewSession } from '../_lib/sessionValidator.js';

/**
 * Returns authoritative server time & remaining session duration for the live
 * countdown timer and cross-tab expiration lock.
 */
export async function GET(request: Request): Promise<Response> {
  const secure = isHttpsRequest(request);

  try {
    const result = await validatePreviewSession(request);

    if (!result.previewMode) {
      return jsonResponse({
        previewMode: false,
        valid: true,
        serverNow: result.serverNow,
      });
    }

    if (result.misconfigured) {
      return jsonResponse(
        {
          previewMode: true,
          valid: false,
          expired: false,
          reason: result.reason,
          serverNow: result.serverNow,
        },
        503,
      );
    }

    if (!result.valid || !result.expiresAt) {
      return jsonResponse(
        {
          previewMode: true,
          valid: false,
          expired: result.reason === 'expired' || result.reason === 'revoked',
          reason: result.reason,
          serverNow: result.serverNow,
        },
        401,
        {
          'Set-Cookie': clearSessionCookieHeader(secure),
        },
      );
    }

    const extraHeaders: Record<string, string> = {};
    if (result.needsCookieRefresh && result.sessionId && result.tokenHash) {
      const secret = getSessionSecret();
      if (secret) {
        const refreshed = await signSessionPayload(
          {
            sid: result.sessionId,
            th: result.tokenHash,
            exp: result.expiresAt,
          },
          secret,
        );
        extraHeaders['Set-Cookie'] = buildSessionCookieHeader(
          refreshed,
          Math.ceil((result.expiresAt - result.serverNow) / 1000),
          secure,
        );
      }
    }

    return jsonResponse(
      {
        previewMode: true,
        valid: true,
        isDeveloper: Boolean(result.isDeveloper),
        serverNow: result.serverNow,
        firstActivatedAt: result.firstActivatedAt ?? null,
        expiresAt: result.expiresAt,
        remainingMs: result.remainingMs ?? 0,
      },
      200,
      extraHeaders,
    );
  } catch (error) {
    console.error('[preview-session] Error validating current session', error);
    return jsonResponse(
      {
        previewMode: true,
        valid: false,
        reason: 'service_unavailable',
      },
      503,
    );
  }
}
