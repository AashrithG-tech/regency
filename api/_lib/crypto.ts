const encoder = new TextEncoder();
const decoder = new TextDecoder();

export interface SessionCookiePayload {
  /** Preview session identifier (or developer session identifier) */
  sid: string;
  /** SHA-256 hex digest of the preview token (or 'dev_session' for developer bypass) */
  th: string;
  /** Authoritative expiration timestamp in milliseconds */
  exp: number;
  /** Optional developer access flag (only issued via ADMIN_SECRET endpoint) */
  dev?: boolean;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(input)) return null;
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string, usages: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    usages,
  );
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(value));
  const view = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < view.length; i += 1) {
    hex += view[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export function generateSecureToken(byteLength = 24): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToBase64Url(bytes);
}

export function generateSessionId(prefix = 'prv'): string {
  return `${prefix}_${generateSecureToken(12)}`;
}

/**
 * Constant-time string comparison using an ephemeral per-call HMAC key
 * so lengths and characters are compared via fixed 32-byte digests.
 */
export async function timingSafeEqual(a: string, b: string): Promise<boolean> {
  const keyBytes = new Uint8Array(32);
  crypto.getRandomValues(keyBytes);
  const key = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const [sigA, sigB] = await Promise.all([
    crypto.subtle.sign('HMAC', key, encoder.encode(a)),
    crypto.subtle.sign('HMAC', key, encoder.encode(b)),
  ]);
  const bytesA = new Uint8Array(sigA);
  const bytesB = new Uint8Array(sigB);
  let diff = a.length === b.length ? 0 : 1;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

export async function signSessionPayload(
  payload: SessionCookiePayload,
  secret: string,
): Promise<string> {
  const payloadB64 = bytesToBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const sigB64 = bytesToBase64Url(new Uint8Array(sig));
  return `${payloadB64}.${sigB64}`;
}

export async function verifySessionCookieValue(
  rawCookie: string | undefined,
  secret: string,
): Promise<SessionCookiePayload | null> {
  if (!rawCookie || !secret) return null;
  const parts = rawCookie.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  const sigBytes = base64UrlToBytes(sigB64);
  const payloadBytes = base64UrlToBytes(payloadB64);
  if (!sigBytes || !payloadBytes) return null;

  try {
    const key = await importHmacKey(secret, ['verify']);
    const sigCopy = new Uint8Array(sigBytes.length);
    sigCopy.set(sigBytes);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigCopy.buffer,
      encoder.encode(payloadB64),
    );
    if (!valid) return null;

    const parsed = JSON.parse(decoder.decode(payloadBytes)) as Partial<SessionCookiePayload>;
    if (
      typeof parsed.sid !== 'string' ||
      typeof parsed.th !== 'string' ||
      typeof parsed.exp !== 'number' ||
      !Number.isFinite(parsed.exp)
    ) {
      return null;
    }

    return {
      sid: parsed.sid,
      th: parsed.th,
      exp: parsed.exp,
      dev: Boolean(parsed.dev),
    };
  } catch {
    return null;
  }
}
