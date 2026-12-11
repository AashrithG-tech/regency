import {
  generateSecureToken,
  generateSessionId,
  sha256Hex,
} from '../_lib/crypto.js';
import {
  getClientIp,
  getConfiguredDurationSeconds,
  jsonResponse,
  verifyAdminAuthorization,
} from '../_lib/http.js';
import {
  checkRateLimit,
  createRedisClient,
  evaluateRecordStatus,
  getTokenRecordByHash,
  getTokenRecordBySessionId,
  listTokenRecords,
  saveTokenRecord,
  type PreviewTokenRecord,
} from '../_lib/store.js';

function formatTokenSummary(record: PreviewTokenRecord, serverNow: number) {
  const status = evaluateRecordStatus(record, serverNow);
  const remainingMs =
    status === 'active' && record.expiresAt !== null
      ? Math.max(0, record.expiresAt - serverNow)
      : status === 'ready'
        ? record.durationSeconds * 1000
        : 0;

  return {
    sessionId: record.sessionId,
    tokenHashPrefix: record.tokenHash.slice(0, 12),
    label: record.label,
    status,
    durationSeconds: record.durationSeconds,
    createdAt: record.createdAt,
    firstActivatedAt: record.firstActivatedAt,
    expiresAt: record.expiresAt,
    revokedAt: record.revokedAt,
    lastExtendedAt: record.lastExtendedAt ?? null,
    remainingMs,
    remainingSeconds: Math.ceil(remainingMs / 1000),
  };
}

async function authorizeAndGetRedis(request: Request) {
  const auth = await verifyAdminAuthorization(request);
  if (auth.misconfigured) {
    console.error('[admin-tokens] ADMIN_SECRET missing or too short');
    return {
      error: jsonResponse({ error: 'Admin secret is not configured on the server.' }, 503),
    };
  }
  if (!auth.authorized) {
    return {
      error: jsonResponse({ error: 'Unauthorized developer credentials.' }, 401),
    };
  }

  const redis = createRedisClient();
  if (!redis) {
    console.error('[admin-tokens] Redis store unavailable');
    return {
      error: jsonResponse({ error: 'Preview store is not configured.' }, 503),
    };
  }

  const ip = getClientIp(request);
  const rl = await checkRateLimit(redis, 'admin_api', ip, 40, 60);
  if (!rl.allowed) {
    return {
      error: jsonResponse({ error: 'Admin API rate limit exceeded.' }, 429),
    };
  }

  return { redis };
}

export async function GET(request: Request): Promise<Response> {
  try {
    const ctx = await authorizeAndGetRedis(request);
    if (ctx.error || !ctx.redis) return ctx.error!;

    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId')?.trim();
    const serverNow = Date.now();

    if (sessionId) {
      const record = await getTokenRecordBySessionId(ctx.redis, sessionId);
      if (!record) {
        return jsonResponse({ error: 'Preview session not found.' }, 404);
      }
      return jsonResponse({
        serverNow,
        session: formatTokenSummary(record, serverNow),
      });
    }

    const records = await listTokenRecords(ctx.redis, 50);
    return jsonResponse({
      serverNow,
      sessions: records.map((rec) => formatTokenSummary(rec, serverNow)),
    });
  } catch (error) {
    console.error('[admin-tokens] GET failed', error);
    return jsonResponse({ error: 'Failed to inspect preview tokens.' }, 500);
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const ctx = await authorizeAndGetRedis(request);
    if (ctx.error || !ctx.redis) return ctx.error!;

    let body: {
      label?: string;
      durationMinutes?: number;
      durationSeconds?: number;
    } = {};
    try {
      body = (await request.json()) as typeof body;
    } catch {
      body = {};
    }

    const defaultSeconds = getConfiguredDurationSeconds();
    let durationSeconds = defaultSeconds;
    if (
      typeof body.durationSeconds === 'number' &&
      Number.isFinite(body.durationSeconds) &&
      body.durationSeconds >= 5 &&
      body.durationSeconds <= 60 * 60 * 24 * 30
    ) {
      durationSeconds = Math.floor(body.durationSeconds);
    } else if (
      typeof body.durationMinutes === 'number' &&
      Number.isFinite(body.durationMinutes) &&
      body.durationMinutes >= 1 &&
      body.durationMinutes <= 60 * 24 * 30
    ) {
      durationSeconds = Math.floor(body.durationMinutes * 60);
    }

    const label =
      typeof body.label === 'string' && body.label.trim().length > 0
        ? body.label.trim().slice(0, 80)
        : 'Regency PU College Client Design Review';

    const rawToken = generateSecureToken(24);
    const tokenHash = await sha256Hex(rawToken);
    const sessionId = generateSessionId('prv');
    const serverNow = Date.now();

    const record: PreviewTokenRecord = {
      tokenHash,
      sessionId,
      label,
      createdAt: serverNow,
      firstActivatedAt: null,
      expiresAt: null,
      durationSeconds,
      revokedAt: null,
      lastExtendedAt: null,
    };

    await saveTokenRecord(ctx.redis, record, true);

    return jsonResponse(
      {
        created: true,
        rawToken,
        previewPath: `/review/${rawToken}`,
        session: formatTokenSummary(record, serverNow),
      },
      201,
    );
  } catch (error) {
    console.error('[admin-tokens] POST failed', error);
    return jsonResponse({ error: 'Failed to generate preview token.' }, 500);
  }
}

export async function PATCH(request: Request): Promise<Response> {
  try {
    const ctx = await authorizeAndGetRedis(request);
    if (ctx.error || !ctx.redis) return ctx.error!;

    let body: {
      action?: 'revoke' | 'extend' | 'replace';
      sessionId?: string;
      token?: string;
      extendMinutes?: number;
      extendSeconds?: number;
    };
    try {
      body = (await request.json()) as typeof body;
    } catch {
      return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
    }

    const action = body?.action;
    if (action !== 'revoke' && action !== 'extend' && action !== 'replace') {
      return jsonResponse(
        { error: 'Action must be "revoke", "extend", or "replace".' },
        400,
      );
    }

    let record: PreviewTokenRecord | null = null;
    if (typeof body.sessionId === 'string' && body.sessionId.trim()) {
      record = await getTokenRecordBySessionId(ctx.redis, body.sessionId.trim());
    } else if (typeof body.token === 'string' && body.token.trim()) {
      const hash = await sha256Hex(body.token.trim());
      record = await getTokenRecordByHash(ctx.redis, hash);
    }

    if (!record) {
      return jsonResponse({ error: 'Preview session not found.' }, 404);
    }

    const serverNow = Date.now();

    if (action === 'revoke') {
      record.revokedAt = serverNow;
      await saveTokenRecord(ctx.redis, record, false);
      return jsonResponse({
        updated: true,
        action: 'revoke',
        session: formatTokenSummary(record, serverNow),
      });
    }

    if (action === 'extend') {
      const extraSeconds =
        typeof body.extendSeconds === 'number' &&
        Number.isFinite(body.extendSeconds) &&
        body.extendSeconds >= 10
          ? Math.floor(body.extendSeconds)
          : typeof body.extendMinutes === 'number' &&
              Number.isFinite(body.extendMinutes) &&
              body.extendMinutes >= 1
            ? Math.floor(body.extendMinutes * 60)
            : 3600;

      if (record.firstActivatedAt === null || record.expiresAt === null) {
        record.durationSeconds += extraSeconds;
      } else {
        const baseline = Math.max(serverNow, record.expiresAt);
        record.expiresAt = baseline + extraSeconds * 1000;
      }
      record.revokedAt = null;
      record.lastExtendedAt = serverNow;
      await saveTokenRecord(ctx.redis, record, false);

      return jsonResponse({
        updated: true,
        action: 'extend',
        session: formatTokenSummary(record, serverNow),
      });
    }

    // action === 'replace': revoke old session immediately & issue fresh unactivated link
    record.revokedAt = serverNow;
    await saveTokenRecord(ctx.redis, record, false);

    const rawToken = generateSecureToken(24);
    const tokenHash = await sha256Hex(rawToken);
    const replacementSessionId = generateSessionId('prv');

    const replacement: PreviewTokenRecord = {
      tokenHash,
      sessionId: replacementSessionId,
      label: record.label,
      createdAt: serverNow,
      firstActivatedAt: null,
      expiresAt: null,
      durationSeconds: record.durationSeconds,
      revokedAt: null,
      lastExtendedAt: null,
    };

    await saveTokenRecord(ctx.redis, replacement, true);

    return jsonResponse({
      updated: true,
      action: 'replace',
      revokedSessionId: record.sessionId,
      rawToken,
      previewPath: `/review/${rawToken}`,
      session: formatTokenSummary(replacement, serverNow),
    });
  } catch (error) {
    console.error('[admin-tokens] PATCH failed', error);
    return jsonResponse({ error: 'Failed to update preview token.' }, 500);
  }
}
