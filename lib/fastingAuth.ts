import { createHash, timingSafeEqual } from 'crypto';

// Server-side password gate for the Fasting page.
// The page content is only rendered on the server after the unlock cookie is present,
// so it never appears in the HTML sent to a locked visitor.

export const FASTEN_COOKIE = 'vbc_fasten_unlock';

const PASSWORD = 'vBC';
const SALT = 'vbc-stuttgart-fasten-2026';

export function fastenToken(): string {
  return createHash('sha256').update(`${SALT}:${PASSWORD}`).digest('hex');
}

export function isCorrectPassword(input: unknown): boolean {
  if (typeof input !== 'string') return false;
  const a = Buffer.from(input, 'utf8');
  const b = Buffer.from(PASSWORD, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}

export function isUnlocked(cookieValue: string | undefined): boolean {
  if (!cookieValue) return false;
  const a = Buffer.from(cookieValue, 'utf8');
  const b = Buffer.from(fastenToken(), 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}
