import { Redis } from '@upstash/redis';
import { sha256Hex } from './crypto.js';

export interface PreviewTokenRecord {
  tokenHash: string;
  sessionId: string;
  label: string;
  createdAt: number;
  firstActivatedAt: number | null;
  expiresAt: number | null;
  durationSeconds: number;
  revokedAt: number | null;
  lastExtendedAt?: number | null;
}

export type ActivationStatus =
  | 'activated_now'
  | 'already_active'
  | 'expired'
  | 'revoked'
  | 'not_found';

export interface ActivateResult {
  status: ActivationStatus;
  record?: PreviewTokenRecord;
}

const KEY_PREFIX = 'regency:preview:token:';
const SID_PREFIX = 'regency:preview:sid:';
const INDEX_KEY = 'regency:preview:index';
const RL_PREFIX = 'regency:preview:rl:';

const ACTIVATE_LUA = `
local raw = redis.call('GET', KEYS[1])
if not raw then
  return cjson.encode({ status = 'not_found' })
end
local rec = cjson.decode(raw)
local now = tonumber(ARGV[1])
if rec.revokedAt ~= nil and rec.revokedAt ~= false and rec.revokedAt ~= cjson.null then
  return cjson.encode({ status = 'revoked', record = rec })
end
if rec.firstActivatedAt == nil or rec.firstActivatedAt == false or rec.firstActivatedAt == cjson.null then
  local durMs = tonumber(rec.durationSeconds) * 1000
  rec.firstActivatedAt = now
  rec.expiresAt = now + durMs
  redis.call('SET', KEYS[1], cjson.encode(rec))
  return cjson.encode({ status = 'activated_now', record = rec })
end
if now >= tonumber(rec.expiresAt) then
  return cjson.encode({ status = 'expired', record = rec })
end
return cjson.encode({ status = 'already_active', record = rec })
`;

const RATE_LIMIT_LUA = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then
  redis.call('EXPIRE', KEYS[1], tonumber(ARGV[1]))
end
return count
`;

export function createRedisClient(): Redis | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL?.trim() || process.env.KV_REST_API_URL?.trim();
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || process.env.KV_REST_API_TOKEN?.trim();

  if (!url || !token) return null;
  return new Redis({ url, token });
}

function normalizeRecord(raw: unknown): PreviewTokenRecord | null {
  if (!raw) return null;
  const parsed =
    typeof raw === 'string'
      ? (JSON.parse(raw) as Partial<PreviewTokenRecord>)
      : (raw as Partial<PreviewTokenRecord>);

  if (!parsed || typeof parsed.tokenHash !== 'string' || typeof parsed.sessionId !== 'string') {
    return null;
  }

  return {
    tokenHash: parsed.tokenHash,
    sessionId: parsed.sessionId,
    label: typeof parsed.label === 'string' ? parsed.label : 'Client Design Review',
    createdAt: Number(parsed.createdAt) || 0,
    firstActivatedAt:
      typeof parsed.firstActivatedAt === 'number' ? parsed.firstActivatedAt : null,
    expiresAt: typeof parsed.expiresAt === 'number' ? parsed.expiresAt : null,
    durationSeconds: Number(parsed.durationSeconds) || 3600,
    revokedAt: typeof parsed.revokedAt === 'number' ? parsed.revokedAt : null,
    lastExtendedAt:
      typeof parsed.lastExtendedAt === 'number' ? parsed.lastExtendedAt : null,
  };
}

export async function getTokenRecordByHash(
  redis: Redis,
  tokenHash: string,
): Promise<PreviewTokenRecord | null> {
  const raw = await redis.get(`${KEY_PREFIX}${tokenHash}`);
  return normalizeRecord(raw);
}

export async function getTokenRecordBySessionId(
  redis: Redis,
  sessionId: string,
): Promise<PreviewTokenRecord | null> {
  const tokenHash = await redis.get<string>(`${SID_PREFIX}${sessionId}`);
  if (!tokenHash) return null;
  return getTokenRecordByHash(redis, tokenHash);
}

export async function saveTokenRecord(
  redis: Redis,
  record: PreviewTokenRecord,
  isNew = false,
): Promise<void> {
  const serialized = JSON.stringify(record);
  await redis.set(`${KEY_PREFIX}${record.tokenHash}`, serialized);
  if (isNew) {
    await Promise.all([
      redis.set(`${SID_PREFIX}${record.sessionId}`, record.tokenHash),
      redis.zadd(INDEX_KEY, { score: record.createdAt, member: record.tokenHash }),
    ]);
  }
}

export async function activateTokenAtomic(
  redis: Redis,
  tokenHash: string,
  serverNow: number,
): Promise<ActivateResult> {
  const rawResult = await redis.eval(
    ACTIVATE_LUA,
    [`${KEY_PREFIX}${tokenHash}`],
    [String(serverNow)],
  );
  const parsed = (
    typeof rawResult === 'string' ? JSON.parse(rawResult) : rawResult
  ) as { status?: ActivationStatus; record?: unknown };

  const status: ActivationStatus = parsed?.status ?? 'not_found';
  const record = parsed?.record ? normalizeRecord(parsed.record) ?? undefined : undefined;
  return { status, record };
}

export async function listTokenRecords(
  redis: Redis,
  limit = 50,
): Promise<PreviewTokenRecord[]> {
  const hashes = await redis.zrange<string[]>(INDEX_KEY, 0, Math.max(0, limit - 1), {
    rev: true,
  });
  if (!hashes || hashes.length === 0) return [];
  const keys = hashes.map((h) => `${KEY_PREFIX}${h}`);
  const raws = await redis.mget<unknown[]>(...keys);
  return raws
    .map((item) => normalizeRecord(item))
    .filter((rec): rec is PreviewTokenRecord => rec !== null);
}

export async function checkRateLimit(
  redis: Redis,
  scope: string,
  clientIp: string,
  maxRequests: number,
  windowSeconds: number,
): Promise<{ allowed: boolean; count: number; limit: number }> {
  const ipHash = (await sha256Hex(clientIp || 'unknown')).slice(0, 16);
  const key = `${RL_PREFIX}${scope}:${ipHash}`;
  const count = Number(await redis.eval(RATE_LIMIT_LUA, [key], [String(windowSeconds)])) || 1;
  return {
    allowed: count <= maxRequests,
    count,
    limit: maxRequests,
  };
}

export function evaluateRecordStatus(
  record: PreviewTokenRecord | null,
  serverNow: number,
): 'invalid' | 'revoked' | 'ready' | 'active' | 'expired' {
  if (!record) return 'invalid';
  if (record.revokedAt !== null) return 'revoked';
  if (record.firstActivatedAt === null || record.expiresAt === null) return 'ready';
  if (serverNow >= record.expiresAt) return 'expired';
  return 'active';
}
