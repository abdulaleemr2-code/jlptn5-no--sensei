import crypto from 'node:crypto';
import type { Request, Response } from 'express';

const SCRYPT_KEY_LENGTH = 64;
const SCRYPT_PREFIX = 'scrypt$';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const SESSION_COOKIE_NAME = 'jlpt_n5_session';

// Read signing key from env, falling back to an ephemeral in-memory secret for local preview.
if (!process.env.SESSION_SECRET && process.env.NODE_ENV === 'production') {
  console.warn('[auth] SESSION_SECRET is not set; using an ephemeral secret (sessions will reset on restart).');
}
const SESSION_SECRET: Buffer = process.env.SESSION_SECRET
  ? Buffer.from(process.env.SESSION_SECRET, 'utf-8')
  : crypto.randomBytes(32);

interface SessionTokenPayload {
  sub: string;
  email: string;
  jti: string;
  iat: number;
  exp: number;
}

// Track revoked token IDs until their natural expiration time.
const revokedTokenIds = new Map<string, number>();

function pruneRevokedTokens(nowSec: number): void {
  for (const [jti, exp] of revokedTokenIds.entries()) {
    if (exp <= nowSec) {
      revokedTokenIds.delete(jti);
    }
  }
}

export function isHashedPassword(value?: string): boolean {
  return typeof value === 'string' && value.startsWith(SCRYPT_PREFIX);
}

/**
 * Hashes a plaintext password using a unique per-user 16-byte random salt and scrypt.
 * Format: scrypt$<saltHex>$<derivedKeyHex>
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEY_LENGTH).toString('hex');
  return `${SCRYPT_PREFIX}${salt}$${derived}`;
}

/**
 * Constant-time password verification against a stored scrypt hash.
 */
export function verifyPassword(password: string, storedHash?: string): boolean {
  if (!password || !storedHash || !isHashedPassword(storedHash)) {
    return false;
  }
  const parts = storedHash.split('$');
  if (parts.length !== 3) {
    return false;
  }
  const [, saltHex, keyHex] = parts;
  if (!saltHex || !keyHex) {
    return false;
  }

  try {
    const expected = Buffer.from(keyHex, 'hex');
    const derived = crypto.scryptSync(password, saltHex, expected.length);
    if (expected.length !== derived.length) {
      return false;
    }
    return crypto.timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

function toBase64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(input: string): Buffer {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  return Buffer.from(padded, 'base64');
}

function computeSignature(signingInput: string): Buffer {
  return crypto.createHmac('sha256', SESSION_SECRET).update(signingInput).digest();
}

/**
 * Issues a signed, expiring session token (JWT-compatible compact HMAC-SHA256 format).
 */
export function signSessionToken(userId: string, email: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payloadObj: SessionTokenPayload = {
    sub: userId,
    email,
    jti: crypto.randomUUID(),
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const payload = toBase64Url(JSON.stringify(payloadObj));
  const signingInput = `${header}.${payload}`;
  const signature = toBase64Url(computeSignature(signingInput));
  return `${signingInput}.${signature}`;
}

/**
 * Verifies signature, expiration, and revocation status of a signed session token.
 */
export function verifySessionToken(token?: string | null): SessionTokenPayload | null {
  if (!token || typeof token !== 'string') {
    return null;
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }
  const [header, payload, signature] = parts;
  const signingInput = `${header}.${payload}`;

  try {
    const expectedSig = computeSignature(signingInput);
    const providedSig = fromBase64Url(signature);
    if (expectedSig.length !== providedSig.length) {
      return null;
    }
    if (!crypto.timingSafeEqual(expectedSig, providedSig)) {
      return null;
    }

    const decoded = JSON.parse(fromBase64Url(payload).toString('utf-8')) as Partial<SessionTokenPayload>;
    if (!decoded.sub || !decoded.jti || typeof decoded.exp !== 'number') {
      return null;
    }

    const nowSec = Math.floor(Date.now() / 1000);
    pruneRevokedTokens(nowSec);
    if (decoded.exp <= nowSec) {
      return null;
    }
    if (revokedTokenIds.has(decoded.jti)) {
      return null;
    }

    return decoded as SessionTokenPayload;
  } catch {
    return null;
  }
}

export function revokeSessionToken(token?: string | null): void {
  const payload = verifySessionToken(token);
  if (payload) {
    revokedTokenIds.set(payload.jti, payload.exp);
  }
}

export function parseCookies(cookieHeader?: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      cookies[key] = decodeURIComponent(val);
    }
  }
  return cookies;
}

export function setSessionCookie(res: Response, token: string): void {
  const cookie = `${SESSION_COOKIE_NAME}=${encodeURIComponent(
    token
  )}; HttpOnly; Secure; SameSite=None; Partitioned; Path=/; Max-Age=${SESSION_TTL_SECONDS}`;
  res.setHeader('Set-Cookie', cookie);
}

export function clearSessionCookie(res: Response): void {
  const cookie = `${SESSION_COOKIE_NAME}=; HttpOnly; Secure; SameSite=None; Partitioned; Path=/; Max-Age=0`;
  res.setHeader('Set-Cookie', cookie);
}

/**
 * Extracts session token and whether it originated from a browser cookie.
 */
export function extractSessionToken(req: Request): { token: string | null; fromCookie: boolean } {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) {
      return { token: bearer, fromCookie: false };
    }
  }
  const cookies = parseCookies(req.headers.cookie);
  if (cookies[SESSION_COOKIE_NAME]) {
    return { token: cookies[SESSION_COOKIE_NAME], fromCookie: true };
  }
  return { token: null, fromCookie: false };
}

/**
 * CSRF safeguard for cookie-authenticated mutating requests.
 * Accepts matching Origin <-> Host/X-Forwarded-Host or explicit X-Requested-With header.
 */
export function isTrustedCookieMutation(req: Request): boolean {
  if (req.headers['x-requested-with']) {
    return true;
  }
  const origin = req.headers.origin;
  if (!origin || typeof origin !== 'string') {
    return false;
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  const hostHeader = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
  if (!hostHeader) {
    return false;
  }
  try {
    const originHost = new URL(origin).host;
    return originHost === hostHeader.split(',')[0].trim();
  } catch {
    return false;
  }
}
