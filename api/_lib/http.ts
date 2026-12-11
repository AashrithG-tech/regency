import { ipAddress } from '@vercel/functions';
import { timingSafeEqual } from './crypto.js';

export const SESSION_COOKIE_NAME = 'regency_preview_session';
export const DEFAULT_DURATION_SECONDS = 3600; // 60 minutes

export function isClientPreviewMode(): boolean {
  return process.env.CLIENT_PREVIEW_MODE === 'true';
}

export function getSessionSecret(): string | null {
  const secret = process.env.SESSION_SECRET?.trim();
  if (!secret || secret.length < 16) return null;
  return secret;
}

export function getAdminSecret(): string | null {
  const secret = process.env.ADMIN_SECRET?.trim();
  if (!secret || secret.length < 16) return null;
  return secret;
}

export function getConfiguredDurationSeconds(): number {
  const raw = Number(process.env.DEFAULT_PREVIEW_DURATION_SECONDS);
  if (Number.isFinite(raw) && raw >= 10 && raw <= 60 * 60 * 24 * 30) {
    return Math.floor(raw);
  }
  return DEFAULT_DURATION_SECONDS;
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

export function isHttpsRequest(request: Request): boolean {
  try {
    const url = new URL(request.url);
    if (url.protocol === 'https:') return true;
  } catch {
    // Ignore parse errors
  }
  const forwardedProto = request.headers.get('x-forwarded-proto');
  return forwardedProto === 'https';
}

export function buildSessionCookieHeader(
  signedValue: string,
  maxAgeSeconds: number,
  secure: boolean,
): string {
  const clampedMaxAge = Math.max(0, Math.floor(maxAgeSeconds));
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(signedValue)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${clampedMaxAge}`,
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookieHeader(secure: boolean): string {
  return buildSessionCookieHeader('', 0, secure);
}

export function getClientIp(request: Request): string {
  const vercelIp = ipAddress(request);
  if (vercelIp) return vercelIp;
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

export function createSecurityHeaders(options?: {
  previewMode?: boolean;
  extra?: Record<string, string>;
}): Record<string, string> {
  const headers: Record<string, string> = {
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    Pragma: 'no-cache',
    Expires: '0',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    ...(options?.extra ?? {}),
  };

  if (options?.previewMode ?? true) {
    headers['X-Robots-Tag'] = 'noindex, nofollow';
  }

  return headers;
}

export function jsonResponse(
  body: unknown,
  status = 200,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...createSecurityHeaders({ previewMode: true }),
      ...(extraHeaders ?? {}),
    },
  });
}

export async function verifyAdminAuthorization(
  request: Request,
): Promise<{ authorized: boolean; misconfigured: boolean }> {
  const configuredSecret = getAdminSecret();
  if (!configuredSecret) {
    return { authorized: false, misconfigured: true };
  }

  const authHeader = request.headers.get('authorization') || '';
  const bearerMatch = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const provided =
    bearerMatch?.[1]?.trim() || request.headers.get('x-admin-secret')?.trim() || '';

  if (!provided) {
    return { authorized: false, misconfigured: false };
  }

  const matches = await timingSafeEqual(provided, configuredSecret);
  return { authorized: matches, misconfigured: false };
}
