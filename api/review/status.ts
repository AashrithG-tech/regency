import { sha256Hex } from '../_lib/crypto.js';
import {
  getClientIp,
  isClientPreviewMode,
  jsonResponse,
} from '../_lib/http.js';
import {
  checkRateLimit,
  createRedisClient,
  evaluateRecordStatus,
  getTokenRecordByHash,
} from '../_lib/store.js';

/**
 * Read-only preview token status check.
 * NEVER activates or starts the 60-minute timer so WhatsApp/email link scanners
 * and accidental GET visits cannot prematurely trigger expiry.
 */
export async function GET(request: Request): Promise<Response> {
  if (!isClientPreviewMode()) {
    return jsonResponse({
      previewMode: false,
      state: 'production',
    });
  }

  const redis = createRedisClient();
  if (!redis) {
    console.error('[preview-status] Upstash Redis credentials missing while CLIENT_PREVIEW_MODE=true');
    return jsonResponse(
      {
        previewMode: true,
        state: 'service_unavailable',
        error: 'Preview validation service is temporarily unavailable.',
      },
      503,
    );
  }

  try {
    const ip = getClientIp(request);
    const rl = await checkRateLimit(redis, 'review_status', ip, 40, 60);
    if (!rl.allowed) {
      return jsonResponse(
        {
          previewMode: true,
          state: 'rate_limited',
          error: 'Too many preview status checks. Please wait a moment.',
        },
        429,
      );
    }

    const url = new URL(request.url);
    const token = url.searchParams.get('token')?.trim() || '';
    if (!/^[A-Za-z0-9_-]{8,128}$/.test(token)) {
      return jsonResponse(
        {
          previewMode: true,
          state: 'invalid',
        },
        404,
      );
    }

    const tokenHash = await sha256Hex(token);
    const record = await getTokenRecordByHash(redis, tokenHash);
    const serverNow = Date.now();
    const state = evaluateRecordStatus(record, serverNow);

    if (!record || state === 'invalid') {
      return jsonResponse(
        {
          previewMode: true,
          state: 'invalid',
        },
        404,
      );
    }

    const remainingMs =
      state === 'active' && record.expiresAt !== null
        ? Math.max(0, record.expiresAt - serverNow)
        : state === 'ready'
          ? record.durationSeconds * 1000
          : 0;

    return jsonResponse({
      previewMode: true,
      state,
      label: record.label,
      durationSeconds: record.durationSeconds,
      serverNow,
      firstActivatedAt: record.firstActivatedAt,
      expiresAt: record.expiresAt,
      remainingMs,
    });
  } catch (error) {
    console.error('[preview-status] Unexpected error checking token status', error);
    return jsonResponse(
      {
        previewMode: true,
        state: 'service_unavailable',
        error: 'Unable to validate preview token right now.',
      },
      503,
    );
  }
}
